import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";
import Stripe from "stripe";

export async function POST(request) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await auth();

  if (!session || !session.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { sessionId, bookingId } = await request.json();

    // Verify session with Stripe
    const stripeSession = await stripe.checkout.sessions.retrieve(sessionId);

    if (stripeSession.payment_status === "paid") {
      // Update booking status
      const result = await sql`
        UPDATE bookings 
        SET status = 'paid' 
        WHERE id = ${bookingId} AND stripe_session_id = ${sessionId}
        RETURNING *
      `;

      if (result.length > 0) {
        // Fetch equipment name for the UI
        const equipment =
          await sql`SELECT name FROM equipment WHERE id = ${result[0].equipment_id}`;
        return Response.json({
          booking: {
            ...result[0],
            equipment_name: equipment[0]?.name,
          },
        });
      }
    }

    return Response.json({ error: "Payment not verified" }, { status: 400 });
  } catch (err) {
    console.error("Booking verification error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
