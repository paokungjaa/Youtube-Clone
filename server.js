const express = require('express');
const mysql = require('mysql2');
const dotenv = require('dotenv');
const bodyParser = require('body-parser')
const cors = require('cors');

const app = express();
dotenv.config();


app.use(express.json());
app.use(bodyParser.json());
app.use(cors());

const db =mysql.createConnection ({
  host: process.env.DB_HOST,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT
});
db.connect((err)=> {
  if(err){
    throw err;
  }
  console.log("connect to database")


});

app.get('/', (req, res) => {
  const query = `SELECT vl.video_id, vl.video_title, vl.video_url, vl.video_thumbnail,vl.video_created_at, 
  c.channel_name, c.channel_id, c.channel_profile_picture,
  p.view_count
  FROM videos_long vl
  JOIN channels c ON vl.channel_id = c.channel_id
  JOIN popular p ON vl.video_id = p.video_id 
  
  `;

  db.query(query, (err, result)=>{
    if(err){
        console.log("เกิดข้อผิดพลาดขึ้น",err);
        res.status(500).send("เกิดข้อผิดพลาดตอนดึงข้อมมูล",err)
    }
    res.send(result)
  })
});

app.get('/subscription', (req, res) => {
  const userId = req.query.userId;

  const query = `
    SELECT u.user_id, u.user_name, u.user_profile_picture,
           c.channel_name, c.channel_profile_picture, c.channel_id
    FROM users u
    JOIN channel_subscribe cs ON u.user_id = cs.user_id
    JOIN channels c ON cs.channel_id = c.channel_id
    WHERE u.user_id = ?
  `;

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error('เกิดข้อผิดพลาดขึ้น', err);
      return res.status(500).json({ error: 'เกิดข้อผิดพลาดตอนดึงข้อมูล' });
    }
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

