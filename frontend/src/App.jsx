import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  var [itms, setItms] = useState([])
    var [cat, setCat] = useState('Car')
  var [brnd, setBrnd] = useState('')
    var [mdl, setMdl] = useState('')
  var [prc, setPrc] = useState('')
    var [cnd, setCnd] = useState('')

    useEffect(function() {
      fItms()
    }, [])

  async function fItms() {
      try {
        var res = await fetch('http://localhost:5000/api/items')
          var data = await res.json()
        setItms(data)
      } catch (e) {
          console.log('err')
      }
  }

    async function sub(e) {
      e.preventDefault()
        var ni = { cat: cat, brnd: brnd, mdl: mdl, prc: Number(prc), cnd: cnd }
      try {
          var res = await fetch('http://localhost:5000/api/items', {
              method: 'POST',
            headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(ni)
          })
            if (res.ok) {
              setBrnd(''); setMdl(''); setPrc(''); setCnd('')
                fItms()
            }
        } catch (err) {
            console.log('err')
        }
    }

    return (
      <div className="app-wrap">
        <header className="h-top">
      <h1>Used Items Marketplace</h1>
        <p>Buy and sell pre-owned items easily</p>
      </header>

      <main className="mn-cnt">
        <section className="f-sec">
      <h2>List an Item</h2>
        <form onSubmit={sub} className="i-frm">
      <div className="g-box">
        <label>Category</label>
      <select value={cat} onChange={function(e){setCat(e.target.value)}}>
        <option value="Car">Car</option>
      <option value="Bike">Bike</option>
        <option value="Other">Other</option>
      </select>
        </div>
      <div className="g-box">
        <label>Brand</label>
      <input type="text" value={brnd} onChange={function(e){setBrnd(e.target.value)}} required />
        </div>
      <div className="g-box">
        <label>Model</label>
      <input type="text" value={mdl} onChange={function(e){setMdl(e.target.value)}} required />
        </div>
      <div className="g-box">
        <label>Price</label>
      <input type="number" value={prc} onChange={function(e){setPrc(e.target.value)}} required />
        </div>
      <div className="g-box">
        <label>Condition</label>
      <input type="text" value={cnd} onChange={function(e){setCnd(e.target.value)}} required />
        </div>
      <button type="submit" className="s-btn">Post Item</button>
        </form>
      </section>

      <section className="mkt-sec">
        <h2>Items for Sale</h2>
      <div className="i-grd">
        {itms.length === 0 ? (
            <p className="no-i">Nothing here yet.</p>
        ) : (
            itms.map(function(i) {
              return (
                  <div key={i._id} className="i-crd">
                <div className="c-tag">{i.cat}</div>
                  <h3>{i.brnd} {i.mdl}</h3>
                <p>Status: {i.cnd}</p>
                  <p className="p-txt">₹{i.prc}</p>
                </div>
              )
            })
        )}
      </div>
        </section>
      </main>

      <footer className="ftr">
        made by Atharva Zope(123B1D067)
      </footer>
        </div>
    )
}

export default App