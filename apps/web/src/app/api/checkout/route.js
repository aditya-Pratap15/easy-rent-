import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";
import Stripe from "stripe";

export async function POST(request) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await auth();

  if (!session || !session.user?.id) {
    return Response.json(
      { error: "Please sign in to book equipment" },
      { status: 401 },
    );
  }

  try {
    const { equipmentId, startDate, endDate } = await request.json();

    // Fetch equipment details
    const equipment = await sql`
      SELECT * FROM equipment WHERE id = ${equipmentId}
    `;

    if (equipment.length === 0) {
      return Response.json({ error: "Equipment not found" }, { status: 404 });
    }

    const item = equipment[0];
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    const amount = Math.round(days * item.price_per_day * 100); // Stripe expects cents

    // Create a temporary booking record in 'pending' status
    const booking = await sql`
      INSERT INTO bookings (equipment_id, renter_id, start_date, end_date, total_price, status)
      VALUES (${equipmentId}, ${session.user.id}, ${startDate}, ${endDate}, ${days * item.price_per_day}, 'pending')
      RETURNING id
    `;

    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: item.name,
              description: `Rental from ${startDate} to ${endDate} (${days} days)`,
              images: item.image_url ? [item.image_url] : [],
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_CREATE_APP_URL}/bookings/success?session_id={CHECKOUT_SESSION_ID}&booking_id=${booking[0].id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_CREATE_APP_URL}/equipment/${equipmentId}`,
      metadata: {
        bookingId: booking[0].id.toString(),
        userId: session.user.id,
      },
    });

    // Update booking with session ID
    await sql`
      UPDATE bookings SET stripe_session_id = ${checkoutSession.id} WHERE id = ${booking[0].id}
    `;

    return Response.json({ url: checkoutSession.url });
  } catch (err) {
    console.error("Stripe checkout error", err);
    return Response.json(
      { error: "Could not initiate checkout" },
      { status: 500 },
    );
  }
}
