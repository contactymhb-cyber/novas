import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { fetchItems, createItem, updateItem, deleteItem } from '../../api/items'

const emptyProduct = {
  name: '',
  subtitle: '',
  reference: '',
  price: '',
  oldPrice: '',
  badge: '',
  category: '',
  description: '',
  sizes: '',
  colors: '',
  stock: '',
}

export default function Inventaire() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [formData, setFormData] = useState(emptyProduct)
  const [imageFile, setImageFile] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchItems().then(setProducts).catch(() => {})
  }, [])

  const handleEdit = (product) => {
    setEditing(product.id)
    setFormData({
      name: product.name,
      subtitle: product.subtitle,
      reference: product.reference || '',
      price: product.price,
      oldPrice: product.oldPrice || '',
      badge: product.badge || '',
      category: product.category,
      description: product.description,
      sizes: product.sizes?.join(', ') || '',
      colors: product.colors?.join(', ') || '',
      stock: product.stock ?? '',
    })
    setImageFile(null)
    setShowAdd(false)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('name', formData.name)
      fd.append('subtitle', formData.subtitle)
      fd.append('reference', formData.reference)
      fd.append('price', formData.price)
      if (formData.oldPrice) fd.append('old_price', formData.oldPrice)
      fd.append('badge', formData.badge)
      fd.append('category', formData.category)
      fd.append('description', formData.description)
      fd.append('sizes', JSON.stringify(formData.sizes.split(',').map((s) => s.trim()).filter(Boolean)))
      fd.append('colors', JSON.stringify(formData.colors.split(',').map((s) => s.trim()).filter(Boolean)))
      fd.append('stock', formData.stock || 0)
      if (imageFile) fd.append('image', imageFile)

      const updated = await updateItem(editing, fd)
      setProducts((prev) => prev.map((p) => (p.id === editing ? updated : p)))
      setEditing(null)
      setFormData(emptyProduct)
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleAdd = async () => {
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('name', formData.name)
      fd.append('subtitle', formData.subtitle)
      fd.append('reference', formData.reference)
      fd.append('price', formData.price)
      if (formData.oldPrice) fd.append('old_price', formData.oldPrice)
      fd.append('badge', formData.badge)
      fd.append('category', formData.category)
      fd.append('description', formData.description)
      fd.append('sizes', JSON.stringify(formData.sizes.split(',').map((s) => s.trim()).filter(Boolean)))
      fd.append('colors', JSON.stringify(formData.colors.split(',').map((s) => s.trim()).filter(Boolean)))
      fd.append('stock', formData.stock || 0)
      if (imageFile) fd.append('image', imageFile)

      const newItem = await createItem(fd)
      setProducts((prev) => [newItem, ...prev])
      setShowAdd(false)
      setFormData(emptyProduct)
      setImageFile(null)
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteItem(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      if (editing === id) { setEditing(null); setFormData(emptyProduct) }
    } catch (err) {
      alert(err.message)
    }
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const closeModal = () => {
    setEditing(null)
    setShowAdd(false)
    setFormData(emptyProduct)
  }

  const isModalOpen = editing !== null || showAdd

  const inputClass =
    'w-full px-[1.1vh] py-[0.8vh] text-[1vh] tracking-[.04em] border border-border bg-noir text-cream outline-none font-montserrat focus:border-gold transition-colors placeholder:text-muted-darker'

  return (
    <div className="p-[3vh] max-md:p-[1.9vh]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-[3vh] gap-[1.5vh] flex-wrap">
          <div>
            <h1 className="font-bebas text-[4vh] tracking-[.06em] text-cream leading-none mb-[0.4vh]">
              Inventaire
            </h1>
            <p className="font-space text-[2vh] tracking-[.2em] text-muted uppercase">
              {products.length} produits
            </p>
          </div>
          <button
            onClick={() => {
              setShowAdd(true)
              setEditing(null)
              setFormData(emptyProduct)
            }}
            className="bg-gold text-black px-[2.2vh] py-[1.5vh] text-[1.5vh] font-bold tracking-[.2em] uppercase border-none cursor-pointer transition-all duration-200 hover:bg-cream font-montserrat"
          >
            + Ajouter un produit
          </button>
        </div>

        {/* Full-width product table */}
        <div className="bg-linear-to-br from-[#0e0c0a] to-noir border border-border overflow-hidden">
          <div className="px-[2.2vh] py-[1.5vh] border-b border-border flex items-center justify-between">
            <h2 className="font-bebas text-[3vh] tracking-[.06em] text-cream">Catalogue produits</h2>
            <span className="font-space text-[1.5vh] tracking-[.14em] text-muted-dark uppercase">{products.length} articles</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['Produit', 'Stock', 'Prix', 'Catégorie', 'Badge', 'Actions'].map((h) => (
                    <th key={h} className="px-[2.2vh] py-[1.1vh] text-center font-space text-[2vh] tracking-[.18em] text-muted-dark uppercase font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {products.map((p) => (
                    <motion.tr
                      key={p.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-b border-border/50 hover:bg-surface/20 transition-colors"
                    >
                      <td className="px-[2.2vh] py-[1.5vh]">
                        <div className="flex items-center gap-[1.1vh]">
                          <div className="w-10 h-12 bg-surface rounded-sm overflow-hidden shrink-0">
                            <img src={p.image} alt={p.name} className="w-full h-full object-contain p-0.5" />
                          </div>
                          <div>
                            <p className="text-[1.5vh] font-semibold tracking-[.06em] text-cream">{p.name}</p>
                            <p className="font-space text-[1.5vh] text-muted-dark tracking-[.08em]">{p.subtitle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-[2.2vh] py-[1.5vh] text-center">
                        <span className={`font-space text-[1.5vh] tracking-[.06em] ${p.stock < 10 ? 'text-red-400' : 'text-cream'}`}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-[2.2vh] py-[1.5vh] text-center">
                        <span className="font-bebas text-[1.7vh] text-cream">{p.price}€</span>
                        {p.oldPrice && (
                          <s className="font-bebas text-[1.3vh] text-muted-darker ml-[0.4vh]">{p.oldPrice}€</s>
                        )}
                      </td>
                      <td className="px-[2.2vh] py-[1.5vh] text-center">
                        <span className="font-space text-[1.5vh] tracking-widest text-muted uppercase">{p.category}</span>
                      </td>
                      <td className="px-[2.2vh] py-[1.5vh] text-center">
                        {p.badge && (
                          <span className={`font-space text-[0.7vh] tracking-[.14em] px-[0.8vh] py-[0.4vh] uppercase border ${
                            p.badge === 'new' ? 'border-gold text-gold' : 'border-[#333] text-[#555]'
                          }`}>
                            {p.badge === 'new' ? 'New' : 'Soldé'}
                          </span>
                        )}
                      </td>
                      <td className="px-[2.2vh] py-[1.5vh] text-center">
                        <div className="flex gap-[0.8vh] justify-center">
                          <button
                            onClick={() => handleEdit(p)}
                            className="font-space text-[1.5vh] tracking-[.12em] text-gold uppercase bg-transparent border border-gold px-[1.1vh] py-[0.6vh] cursor-pointer transition-all hover:bg-gold hover:text-black"
                          >
                            Modifier
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="font-space text-[1.5vh] tracking-[.12em] text-muted-dark uppercase bg-transparent border border-border-light px-[1.1vh] py-[0.6vh] cursor-pointer transition-all hover:border-red-400 hover:text-red-400"
                          >
                            Suppr.
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Modal overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-[1.5vh]"
            onClick={closeModal}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative bg-noir-card border border-border p-[3vh] w-full max-w-130 max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-[1.7vh] text-muted hover:text-cream bg-transparent border-none cursor-pointer transition-colors"
              >
                ×
              </button>

              <h3 className="font-bebas text-[2.6vh] tracking-[.06em] text-cream mb-[0.4vh]">
                {showAdd ? 'Nouveau produit' : 'Modifier le produit'}
              </h3>
              <p className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase mb-[2.2vh]">
                {showAdd ? 'Remplissez les informations' : formData.name}
              </p>

              <div className="space-y-[1.5vh]">
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Référence</label>
                  <input value={formData.reference} onChange={(e) => handleChange('reference', e.target.value)} className={inputClass} placeholder="NX-TEE-001" />
                </div>
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Nom</label>
                  <input value={formData.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} placeholder="Nom du produit" />
                </div>
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Sous-titre</label>
                  <input value={formData.subtitle} onChange={(e) => handleChange('subtitle', e.target.value)} className={inputClass} placeholder="Sous-titre" />
                </div>
                <div className="grid grid-cols-2 gap-[1.1vh]">
                  <div>
                    <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Prix (€)</label>
                    <input type="number" value={formData.price} onChange={(e) => handleChange('price', e.target.value)} className={inputClass} placeholder="0" />
                  </div>
                  <div>
                    <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Ancien prix</label>
                    <input type="number" value={formData.oldPrice} onChange={(e) => handleChange('oldPrice', e.target.value)} className={inputClass} placeholder="—" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-[1.1vh]">
                  <div>
                    <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Catégorie</label>
                    <select value={formData.category} onChange={(e) => handleChange('category', e.target.value)} className={inputClass}>
                      <option value="">Choisir</option>
                      {['tops', 'bottoms', 'outerwear', 'accessories', 'sets'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Badge</label>
                    <select value={formData.badge} onChange={(e) => handleChange('badge', e.target.value)} className={inputClass}>
                      <option value="">Aucun</option>
                      <option value="new">New</option>
                      <option value="sold">Soldé</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Image</label>
                  <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className={inputClass} />
                </div>
                {imageFile && (
                  <div className="w-full h-32 bg-surface border border-border overflow-hidden">
                    <img src={URL.createObjectURL(imageFile)} alt="Preview" className="w-full h-full object-contain p-[0.8vh]" />
                  </div>
                )}
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Description</label>
                  <textarea value={formData.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} className={`${inputClass} resize-none`} placeholder="Description du produit" />
                </div>
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Tailles (séparées par ",")</label>
                  <input value={formData.sizes} onChange={(e) => handleChange('sizes', e.target.value)} className={inputClass} placeholder="XS, S, M, L, XL" />
                </div>
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Couleurs hex (séparées par ",")</label>
                  <input value={formData.colors} onChange={(e) => handleChange('colors', e.target.value)} className={inputClass} placeholder="#1a1a1a, #e8d9b8" />
                </div>
                <div>
                  <label className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.6vh]">Stock</label>
                  <input type="number" value={formData.stock} onChange={(e) => handleChange('stock', e.target.value)} className={inputClass} placeholder="0" />
                </div>

                <div className="flex gap-[1.1vh] pt-[0.8vh]">
                  <button
                    onClick={showAdd ? handleAdd : handleSave}
                    disabled={saving}
                    className="flex-1 bg-gold text-black py-[1.1vh] text-[1vh] font-bold tracking-[.2em] uppercase border-none cursor-pointer transition-all duration-200 hover:bg-cream font-montserrat disabled:opacity-50"
                  >
                    {showAdd ? 'Ajouter' : 'Enregistrer'}
                  </button>
                  <button
                    onClick={closeModal}
                    className="px-[1.9vh] py-[1.1vh] text-[1vh] font-medium tracking-[.14em] text-muted uppercase bg-transparent border border-border-light cursor-pointer transition-all hover:border-cream hover:text-cream font-montserrat"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
