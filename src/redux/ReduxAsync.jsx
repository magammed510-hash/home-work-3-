import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUserAsync, deleteUserAsync, editUserAsync, getUsers } from './asyncSlice'

const ReduxAsync = () => {
  let data = useSelector((state) => state.async.data)
  let loading = useSelector((state) => state.async.loading)
  let dispatch = useDispatch()

  let [name, setName] = useState("")
  let [age, setAge] = useState("")
  let [status, setStatus] = useState(true)

  let [editName, setEditName] = useState("")
  let [editAge, setEditAge] = useState("")
  let [editStatus, setEditStatus] = useState(true)
  let [idx, setIdx] = useState(null)

  useEffect(() => {
    dispatch(getUsers())
  }, [])

  function addData(e) {
    e.preventDefault()
    if (!name.trim()) return

    dispatch(addUserAsync({
      name: name,
      age: Number(age) || 0,
      status: status
    }))

    setName("")
    setAge("")
    setStatus(true)
  }

  function openEdit(e) {
    setIdx(e.id)
    setEditName(e.name || "")
    setEditAge(e.age ?? "")
    setEditStatus(Boolean(e.status))
  }

  function editData(e) {
    e.preventDefault()
    if (!editName.trim()) return

    dispatch(editUserAsync({
      id: idx,
      name: editName,
      age: Number(editAge) || 0,
      status: editStatus
    }))

    setIdx(null)
    setEditName("")
    setEditAge("")
    setEditStatus(true)
  }

  return (
    <div className="container">
      <h2 className="title">Redux Async</h2>

      <form onSubmit={addData} className="form-row">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="input input-age"
        />
        <select
          value={status ? 'true' : 'false'}
          onChange={(e) => setStatus(e.target.value === 'true')}
          className="select"
        >
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <button type="submit" className="btn btn-add">Add</button>
      </form>

      <hr className="divider" />

      {loading && <p className="loading">Loading...</p>}

      <div className="list">
        {data.map((e) => (
          <div key={e.id} className="card">
            <div>
              <h3 className="card-name">{e.name}</h3>
              <span className="card-info">
                Age: {e.age} • {e.status ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="actions">
              <button type="button" onClick={() => openEdit(e)} className="btn btn-edit">
                Edit
              </button>
              <button type="button" onClick={() => dispatch(deleteUserAsync(e.id))} className="btn btn-delete">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {idx !== null && (
        <div className="edit-box">
          <h3 className="edit-title">Edit Form</h3>

          <form onSubmit={editData} className="form-row">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="input"
            />
            <input
              type="number"
              value={editAge}
              onChange={(e) => setEditAge(e.target.value)}
              className="input input-age"
            />
            <select
              value={editStatus ? 'true' : 'false'}
              onChange={(e) => setEditStatus(e.target.value === 'true')}
              className="select"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
            <button type="submit" className="btn btn-save">Save</button>
            <button
              type="button"
              onClick={() => {
                setIdx(null)
                setEditName("")
                setEditAge("")
                setEditStatus(true)
              }}
              className="btn btn-cancel"
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default ReduxAsync
