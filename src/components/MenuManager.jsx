import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { subscribeToMenu, addMenuItem, setItemAvailable, deleteMenuItem } from '../services/vendors.js'

const CATEGORIES = ['Mains', 'Drinks', 'Snacks', 'Desserts']
const EMPTY = { name: '', description: '', price: '', category: 'Mains', photoUrl: '' }

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId, ''], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const online = useOnlineStatus()

  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) {
      return setError('Name and a price above 0 are required.')
    }
    if (!values.category.trim()) {
      return setError('Category is required.')
    }
    setError('')
    setNote('')
    const item = {
      ...values,
      name: values.name.trim(),
      category: values.category.trim(),
      price,
    }
    if (!online) {
      addMenuItem(vendorId, item).catch((err) => console.error('Not sent:', err))
      setValues(EMPTY)
      e.target.reset()
      setNote('Saved on this device. It will sync when you are back online.')
      return
    }
    try {
      await addMenuItem(vendorId, item)
      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} — RM {Number(item.price).toFixed(2)}{' '}
              {item.category && <span className="tag">{item.category}</span>}
            </p>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)}
              />{' '}
              Available
            </label>
            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        <input
          name="name"
          placeholder="Name"
          type="text"
          value={values.name}
          onChange={handleChange}
        />
        <input
          name="description"
          placeholder="Description"
          type="text"
          value={values.description}
          onChange={handleChange}
        />
        <input
          name="price"
          placeholder="Price (RM)"
          type="number"
          step="0.01"
          value={values.price}
          onChange={handleChange}
        />
        <select name="category" value={values.category} onChange={handleChange}>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <input
          name="photoUrl"
          placeholder="Photo link (optional)"
          type="text"
          value={values.photoUrl}
          onChange={handleChange}
        />
        {error && <p className="field-error" role="alert">{error}</p>}
        {note && <p className="pending-note" role="status">{note}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager
