import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  const { id } = params;

  try {
    const rows = await sql`
      SELECT e.*, p.full_name as vendor_name 
      FROM equipment e
      JOIN profiles p ON e.vendor_id = p.id
      WHERE e.id = ${id}
    `;

    if (rows.length === 0) {
      return Response.json({ error: "Equipment not found" }, { status: 404 });
    }

    return Response.json({ item: rows[0] });
  } catch (err) {
    console.error("GET /api/equipment/[id] error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
