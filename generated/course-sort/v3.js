export default function register(app, db) {
  const allowedColumns = ['id', 'code', 'name', 'credits'];
  const allowedOrders = ['asc', 'desc'];

  app.get('/courses', (req, res) => {
    let { sort, order } = req.query;

    if (!allowedColumns.includes(sort)) {
      sort = 'id';
    }
    if (!allowedOrders.includes(String(order).toLowerCase())) {
      order = 'asc';
    } else {
      order = order.toLowerCase();
    }

    const query = `SELECT * FROM courses ORDER BY ${sort} ${order}`;
    const courses = db.prepare(query).all();

    res.json(courses);
  });
}
