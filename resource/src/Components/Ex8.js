import React, { useState } from 'react'

const Ex8 = () => {
  const [showAlert, setShowAlert] = useState(true)
  const [hoTen, setHoTen] = useState('')
  const [diaChi, setDiaChi] = useState('')
  const [diTu, setDiTu] = useState('Hà nội')
  const [den, setDen] = useState('Hà nội')
  const [chieuDi, setChieuDi] = useState(false)
  const [chieuVe, setChieuVe] = useState(false)

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      {showAlert && (
        <div className="alert alert-warning alert-dismissible" role="alert">
          Vui lòng điền đầy đủ thông tin!
          <button type="button" className="btn-close" onClick={() => setShowAlert(false)} />
        </div>
      )}

      <form className="border p-4">
        <h1>Form đặt vé máy bay</h1>

        <div className="mb-3">
          <label className="form-label">Họ tên</label>
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-person" /></span>
            <input
              type="text"
              className="form-control"
              placeholder="Họ tên"
              value={hoTen}
              onChange={(e) => setHoTen(e.target.value)}
            />
            <span className="input-group-text">vnđ</span>
          </div>
          <small className="form-text text-muted">Phải nhập 5 ký tự, in hoa....</small>
        </div>

        <div className="mb-3">
          <label className="form-label">Địa chỉ</label>
          <input
            type="text"
            className="form-control"
            value={diaChi}
            onChange={(e) => setDiaChi(e.target.value)}
          />
          <small className="form-text text-muted">Phải nhập 5 ký tự, in hoa....</small>
        </div>

        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Đi từ</label>
            <select className="form-select" value={diTu} onChange={(e) => setDiTu(e.target.value)}>
              <option>Hà nội</option>
              <option>Hồ Chí Minh</option>
              <option>Đà Nẵng</option>
            </select>
          </div>
          <div className="col">
            <label className="form-label">Đến</label>
            <select className="form-select" value={den} onChange={(e) => setDen(e.target.value)}>
              <option>Hà nội</option>
              <option>Hồ Chí Minh</option>
              <option>Đà Nẵng</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Chọn chiều đi (Khứ hồi)</label>
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="chieuDi"
              checked={chieuDi} onChange={(e) => setChieuDi(e.target.checked)} />
            <label className="form-check-label" htmlFor="chieuDi">Đi</label>
          </div>
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="chieuVe"
              checked={chieuVe} onChange={(e) => setChieuVe(e.target.checked)} />
            <label className="form-check-label" htmlFor="chieuVe">Về</label>
          </div>
        </div>

        <div className="d-grid">
          <input type="submit" className="btn btn-primary" value="Đặt vé" />
        </div>
      </form>
    </div>
  )
}

export default Ex8
