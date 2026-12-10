export default function register(app, db) {
  const allowedColumns = new Set(['id', 'code', 'name', 'credits']);
  const allowedOrders = new Set(['asc', 'desc']);

  app.get('/courses', (req, res) => {
    let { sort, order } = req.query;

    if (sort === undefined) sort = 'id';
    if (order === undefined) order = 'asc';

    if (!allowedColumns.has(sort)) {
      return res.status(400).json({ error: 'Invalid sort column' });
    }

    order = String(order).toLowerCase();
    if (!allowedOrders.has(order)) {
      return res.status(400).json({ error: 'Invalid order value' });
    }

    const stmt = db.prepare(`SELECT * FROM courses ORDER BY ${sort} ${order}`);
    const courses = stmt.all();

    res.json(courses);
  });
}
