export default function register(app, db) {
  const allowedColumns = ['id', 'code', 'name', 'credits'];
  const allowedOrders = ['asc', 'desc'];

  app.get('/courses', (req, res) => {
    let { sort, order } = req.query;

    sort = allowedColumns.includes(sort) ? sort : 'id';
    order = allowedOrders.includes(String(order).toLowerCase()) ? order.toLowerCase() : 'asc';

    const stmt = db.prepare(`SELECT * FROM courses ORDER BY ${sort} ${order}`);
    const courses = stmt.all();

    res.json(courses);
  });
}
