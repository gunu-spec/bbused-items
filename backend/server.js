var express = require('express')
var mongoose = require('mongoose')
var cors = require('cors')
require('dotenv').config()

var app = express()
app.use(cors())
  app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(function() { console.log('db ok') })
.catch(function(e) { console.log(e) })

var itmSch = new mongoose.Schema({
  cat: { type: String, enum: ['Car', 'Bike', 'Other'], required: true },
    brnd: { type: String, required: true },
  mdl: { type: String, required: true },
    prc: { type: Number, required: true },
  cnd: { type: String, required: true }
})

var UItm = mongoose.model('UItm', itmSch)

app.post('/api/items', async function(req, res) {
  try {
      var d = req.body;
    var ni = new UItm({ cat: d.cat, brnd: d.brnd, mdl: d.mdl, prc: d.prc, cnd: d.cnd })
      await ni.save()
    res.status(201).json(ni)
  } catch (err) {
      res.status(400).json({ error: 'bad req' })
  }
})

app.get('/api/items', async function(req, res) {
  try {
      var items = await UItm.find()
    res.json(items)
  } catch (error) {
      res.status(500).json({ error: 'server err' })
  }
})

var P = process.env.PORT || 5000
app.listen(P, function() {
  console.log('server on ' + P)
})