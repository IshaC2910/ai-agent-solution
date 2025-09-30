// Minimal scaffold for an agent microservice
const express = require('express');
const app = express();
app.use(express.json());
app.post('/webhook/lead', (req,res)=>{
  console.log('Lead received', req.body);
  // TODO: enqueue lead, enrich, score
  res.status(200).json({status:'accepted'});
});
app.get('/health', (req,res)=>res.json({ok:true}));
const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log('Agent scaffold running on', port));
