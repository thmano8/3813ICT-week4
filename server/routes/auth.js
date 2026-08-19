const   express = require('express');
const router = express.Router();

class User{
    constructor(username, birthdate, age, email, password, valid){
        this.username = username;
        this.birthdate = birthdate;
        this.age = age;
        this.email = email;
        this.password = password;
        this.valid = valid;
    }
}

const users = [
    new User(
        "Mira",
        "2002-05-10",
        24,
        "mira@example.com",
        "123",
        true
    ),

    new User(
        "Jason",
        "2001-03-15",
        25,
        "jason@example.com",
        "456",
        true
    ),

    new User(
        "User",
        "2000-08-20",
        26,
        "user@example.com",
        "789",
        true
    )
];

router.post('/api/auth', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        res.json({
            username: user.username,
            birthdate: user.birthdate,
            age: user.age,
            email: user.email,
            valid: true
        });
    } else {
        res.json({ valid: false });
    }
});

module.exports = router;
        