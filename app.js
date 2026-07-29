//add new data to the database
app.post('/add', (req, res) => {
    const { name, email } = req.body;
    const query = 'INSERT INTO users (name, email) VALUES (?, ?)';
    db.query(query, [name, email], (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error adding user');
        } else {
            res.status(200).send('User added successfully');
        }
    });
});
//add new form to the database
app.post('/add-form', (req, res) => {
    const { title, description } = req.body;
    const query = 'INSERT INTO forms (title, description) VALUES (?, ?)';
    db.query(query, [title, description], (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error adding form');
        } else {
            res.status(200).send('Form added successfully');
        }
    });
});