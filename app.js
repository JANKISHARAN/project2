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