import React from 'react'

const Ex7 = () => {
  return (
    <div className="container mt-3">
      <h5>Cards Columns</h5>
      <div className="row row-cols-1 row-cols-md-3 g-3">

        <div className="col">
          <div className="bg-primary p-2 rounded">
            <div className="card">
              <img src="/logo192.png" className="card-img-top" alt="car" />
              <div className="card-body text-center bg-primary">
                <p className="card-text text-white">Some text inside the first card</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="bg-warning p-2 rounded">
            <div className="card">
              <img src="/logo192.png" className="card-img-top" alt="car" />
              <div className="card-body text-center bg-warning">
                <p className="card-text">Some text inside the first card</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="bg-danger p-2 rounded">
            <div className="card">
              <img src="/logo192.png" className="card-img-top" alt="car" />
              <div className="card-body text-center bg-danger">
                <p className="card-text text-white">Some text inside the first card</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Ex7
