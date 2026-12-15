
import { useCallback, useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

const initialForm = {
    name: "",
    sku: "",
    category: "",
    price: "",
    quantity: "",
    description: ""
};

function App() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // FETCH PRODUCTS
    const fetchProducts = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        try {
            const response = await API.get("/products");
            const fetchedProducts = response.data?.products;

            if (!Array.isArray(fetchedProducts)) {
                throw new Error("Invalid product data received from server");
            }

            setProducts(fetchedProducts);
            setError("");
            return true;

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load products."
            );
            return false;

        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // HANDLE FORM INPUTS
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // ADD OR UPDATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");

        const productData = {
            ...form,
            price: Number(form.price),
            quantity: Number(form.quantity)
        };

        try {
            if (editingId) {
                await API.put(`/products/${editingId}`, productData);
                setMessage("Product updated successfully!");
            } else {
                await API.post("/products", productData);
                setMessage("Product added successfully!");
            }

            setForm(initialForm);
            setEditingId(null);

            const refreshed = await fetchProducts();

            if (!refreshed) {
                setMessage(
                    "Product saved successfully, but the inventory could not be refreshed. Please click Refresh."
                );
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save product. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // EDIT PRODUCT
    const handleEdit = (product) => {
        setForm({
            name: product.name,
            sku: product.sku,
            category: product.category,
            price: String(product.price),
            quantity: String(product.quantity),
            description: product.description || ""
        });

        setEditingId(product._id);
        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE PRODUCT
    const handleDelete = async (id) => {
        if (deletingId !== null) return;

        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        setDeletingId(id);
        setError("");
        setMessage("");

        try {
            await API.delete(`/products/${id}`);

            if (editingId === id) {
                setEditingId(null);
                setForm(initialForm);
            }

            setMessage("Product deleted successfully!");

            const refreshed = await fetchProducts();

            if (!refreshed) {
                setMessage(
                    "Product deleted successfully, but the inventory could not be refreshed. Please click Refresh."
                );
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete product."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // CANCEL EDITING
    const handleCancel = () => {
        setEditingId(null);
        setForm(initialForm);
        setError("");
        setMessage("");
    };

    // INVENTORY CALCULATIONS
    const totalStock = products.reduce(
        (total, product) => total + product.quantity,
        0
    );

    const totalValue = products.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    );

    return (
        <div className="app">
            <header className="header">
                <h1>StockPilot</h1>
                <p>Inventory Management Dashboard</p>
            </header>

            <main className="container">
                <div className="dashboard-heading">
                    <h2>Inventory Overview</h2>

                    <button
                        onClick={() => fetchProducts(true)}
                        disabled={refreshing}
                    >
                        {refreshing ? "Refreshing..." : "Refresh"}
                    </button>
                </div>

                <div className="stats">
                    <div className="stat-card">
                        <h3>Total Products</h3>
                        <p>{products.length}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Total Stock</h3>
                        <p>{totalStock}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Total Inventory Value</h3>
                        <p>₹{totalValue.toFixed(2)}</p>
                    </div>
                </div>

                <section className="form-section">
                    <h2>
                        {editingId ? "Update Product" : "Add New Product"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div>
                                <label htmlFor="name">Product Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    placeholder="Enter product name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="sku">SKU</label>
                                <input
                                    id="sku"
                                    name="sku"
                                    placeholder="Enter SKU"
                                    value={form.sku}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="category">Category</label>
                                <input
                                    id="category"
                                    name="category"
                                    placeholder="Enter category"
                                    value={form.category}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="price">Price (₹)</label>
                                <input
                                    id="price"
                                    name="price"
                                    type="number"
                                    placeholder="Enter price"
                                    min="0"
                                    step="0.01"
                                    value={form.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="quantity">Quantity</label>
                                <input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    placeholder="Enter quantity"
                                    min="0"
                                    step="1"
                                    value={form.quantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="description">Description</label>
                                <input
                                    id="description"
                                    name="description"
                                    placeholder="Enter description"
                                    value={form.description}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-buttons">
                            <button type="submit" disabled={saving}>
                                {saving
                                    ? "Saving..."
                                    : editingId
                                    ? "Update Product"
                                    : "Add Product"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>

                    {message && <p className="success">{message}</p>}
                    {error && <p className="error">{error}</p>}
                </section>

                <section className="product-section">
                    <h2>Product Inventory</h2>

                    {loading && <p>Loading products...</p>}

                    {!loading && error && products.length === 0 && (
                        <p>Unable to display inventory. Please try Refresh.</p>
                    )}

                    {!loading && !error && products.length === 0 && (
                        <p>No products found. Add your first product!</p>
                    )}

                    {!loading && products.length > 0 && (
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>SKU</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr key={product._id}>
                                        <td>{product.name}</td>
                                        <td>{product.sku}</td>
                                        <td>{product.category}</td>
                                        <td>₹{product.price}</td>
                                        <td>{product.quantity}</td>
                                        <td>
                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(product)}
                                                disabled={deletingId !== null}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(product._id)}
                                                disabled={deletingId !== null}
                                            >
                                                {deletingId === product._id
                                                    ? "Deleting..."
                                                    : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
