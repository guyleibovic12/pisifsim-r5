const express=require('express'),session=require('express-session'),bcrypt=require('bcrypt');
const { Pool }=require('pg'); const helmet=require('helmet'); const path=require('path');
const app=express(); const PORT=process.env.PORT||3000;
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false}});
async function q(sql,params){const {rows}=await pool.query(sql,params);return rows;}
(async()=>{
  await pool.query(`CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    role TEXT CHECK(role IN ('admin','teacher','student')) NOT NULL,
    passwordHash TEXT NOT NULL,
    mosaics INTEGER DEFAULT 0)`);
  const c=await q("SELECT COUNT(*)::int AS cnt FROM users");
  if(c[0].cnt===0){const pass=Math.random().toString(36).slice(-10);
    const hash=await bcrypt.hash(pass,10);
    await q("INSERT INTO users(username,role,passwordHash) VALUES($1,$2,$3)",['admin','admin',hash]);
    console.log('*** נוצר אדמין ראשוני ***');console.log('שם משתמש: admin');console.log('סיסמה ראשונית:',pass);}
})().catch(e=>console.error(e));
app.use(helmet());app.use(express.urlencoded({extended:true}));app.use(express.json());
app.use(session({secret:process.env.SESSION_SECRET||'secret',resave:false,saveUninitialized:false,
  cookie:{httpOnly:true,sameSite:'lax'}}));
app.use(express.static(path.join(__dirname,'public')));
app.get('/',(req,res)=>res.redirect('/login.html'));
app.listen(PORT,()=>console.log("פסיפסים רץ על פורט",PORT));
