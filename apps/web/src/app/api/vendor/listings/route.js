import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const { name, description, category, price_per_day, image_url, location } =
      body;

    if (!name || !price_per_day) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO equipment (vendor_id, name, description, category, price_per_day, image_url, location)
      VALUES (${userId}, ${name}, ${description}, ${category}, ${price_per_day}, ${image_url}, ${location})
      RETURNING *
    `;

    return Response.json({ item: result[0] });
  } catch (err) {
    console.error("POST /api/vendor/listings error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const listings = await sql`
      SELECT e.*, COUNT(b.id)::int as total_rentals
      FROM equipment e
      LEFT JOIN bookings b ON e.id = b.equipment_id AND b.status = 'paid'
      WHERE e.vendor_id = ${userId}
      GROUP BY e.id
      ORDER BY e.created_at DESC
    `;

    return Response.json({ listings });
  } catch (err) {
    console.error("GET /api/vendor/listings error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
