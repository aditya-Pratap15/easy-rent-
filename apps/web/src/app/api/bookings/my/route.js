import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const bookings = await sql`
      SELECT b.*, e.name as equipment_name, e.image_url as equipment_image, e.location as equipment_location
      FROM bookings b
      JOIN equipment e ON b.equipment_id = e.id
      WHERE b.renter_id = ${userId}
      ORDER BY b.created_at DESC
    `;

    return Response.json({ bookings });
  } catch (err) {
    console.error("GET /api/bookings/my error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
