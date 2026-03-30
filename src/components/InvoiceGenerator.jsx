import { useInvoice } from "../context/InvoiceContext.jsx";
import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { pdf } from "@react-pdf/renderer";
import InvoicePDF from "./InvoicePDF.jsx";

const InvoiceGenerator = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const { invoiceData, addItem, deleteItem, handleItemsChange, handleChange, setInvoiceData } = useInvoice();
    const [tax, setTax] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);

    const subTotal = invoiceData.items.reduce(
        (acc, item) => acc + (Number(item.quantity) || 0) * (Number(item.price) || 0),
        0
    );
    const Total = subTotal + (subTotal * tax) / 100;

    const resolveLogoUrl = useCallback(async (logo) => {
        if (!logo) return null;
        if (typeof logo === "string") return logo;
        if (logo instanceof File || logo instanceof Blob) {
            return URL.createObjectURL(logo);
        }
        return null;
    }, []);

    const onSubmit = async () => {
        setIsGenerating(true);
        try {
            const logoUrl = await resolveLogoUrl(invoiceData.companyDetails?.logo);
            const patchedData = {
                ...invoiceData,
                companyDetails: {
                    ...invoiceData.companyDetails,
                    logo: logoUrl,
                },
            };
            const blob = await pdf(
                <InvoicePDF invoiceData={patchedData} tax={tax} />
            ).toBlob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `Invoice-${invoiceData.invoiceDetails?.invoiceNumber || "draft"}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            if (logoUrl && logoUrl !== invoiceData.companyDetails?.logo) {
                URL.revokeObjectURL(logoUrl);
            }
            reset();
            setInvoiceData({
                seller: { name: "", address: "", email: "", country: "" },
                buyer: { name: "", address: "", email: "", country: "" },
                invoiceDetails: { invoiceNumber: "", issueDate: "", dueDate: "", currency: "" },
                companyDetails: { logo: null, companyName: "" },
                items: [{ title: "", quantity: "", price: "" }],
                bankDetails: "",
                paypalDetails: "",
                notes: "",
                terms: "",
            });
            setTax(0)
        } catch (err) {
            console.error("PDF generation failed:", err);
            alert("Failed to generate PDF. Please check the console for details.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <>
            <div id={"invoiceGenerator"} className="min-h-screen w-full p-4 sm:p-6 md:p-8 lg:p-12 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-600 leading-tight">
                            Free Invoice Generator
                        </h1>
                        <p className="text-gray-500 mt-4">
                            Create Professional Invoices in seconds Without Login/Signup
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="flex flex-col sm:flex-row gap-4 w-full">
                            <div className="w-full">
                                <label className="block text-gray-700 font-medium mb-2">Company Logo (Optional)</label>
                                <input
                                    className="w-full px-4 py-4 rounded-full focus:outline-none border border-gray-200 bg-white"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        handleChange({ target: { name: "logo", value: file } }, "companyDetails");
                                    }}
                                />
                            </div>
                            <div className="w-full">
                                <label className="block text-gray-700 font-medium mb-2">Company Name *</label>
                                <input
                                    className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                        errors.companyName ? "border-red-500" : "border-gray-200"
                                    } bg-white`}
                                    type="text"
                                    placeholder="Company name"
                                    value={invoiceData.companyDetails.companyName}
                                    {...register("companyName", {
                                        required: { value: true, message: "Company name is required" },
                                        minLength: { value: 3, message: "Must be at least 3 characters" },
                                        maxLength: { value: 20, message: "Cannot be more than 20 characters" },
                                        onChange: (e) => handleChange({ target: { name: "companyName", value: e.target.value } }, "companyDetails"),
                                    })}
                                />
                                {errors.companyName && (
                                    <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-3">
                                <label className="text-xl font-bold mb-2">From</label>
                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Name *</label>
                                    <input
                                        className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                            errors.sellerName ? "border-red-500" : "border-gray-200"
                                        } bg-white`}
                                        type="text"
                                        placeholder="name (required)"
                                        value={invoiceData.seller.name}
                                        {...register("sellerName", {
                                            required: { value: true, message: "Seller name is required" },
                                            minLength: { value: 3, message: "Name must be at least 3 characters" },
                                            maxLength: { value: 20, message: "Cannot be more than 20 characters" },
                                            onChange: (e) => handleChange({ target: { name: "name", value: e.target.value } }, "seller"),
                                        })}
                                    />
                                    {errors.sellerName && (
                                        <p className="text-red-500 text-sm mt-1">{errors.sellerName.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Address *</label>
                                    <textarea
                                        className={`w-full px-4 py-4 rounded-2xl focus:outline-none border ${
                                            errors.sellerAddress ? "border-red-500" : "border-gray-200"
                                        } bg-white`}
                                        placeholder="address"
                                        rows="2"
                                        value={invoiceData.seller.address}
                                        {...register("sellerAddress", {
                                            required: { value: true, message: "Address is required" },
                                            minLength: { value: 4, message: "Address must be at least 4 characters" },
                                            maxLength: { value: 50, message: "Cannot be more than 50 characters" },
                                            onChange: (e) => handleChange({ target: { name: "address", value: e.target.value } }, "seller"),
                                        })}
                                    />
                                    {errors.sellerAddress && (
                                        <p className="text-red-500 text-sm mt-1">{errors.sellerAddress.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Email *</label>
                                    <input
                                        className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                            errors.sellerEmail ? "border-red-500" : "border-gray-200"
                                        } bg-white`}
                                        type="email"
                                        placeholder="email"
                                        value={invoiceData.seller.email}
                                        {...register("sellerEmail", {
                                            required: { value: true, message: "Email is required" },
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: "Invalid email address",
                                            },
                                            onChange: (e) => handleChange({ target: { name: "email", value: e.target.value } }, "seller"),
                                        })}
                                    />
                                    {errors.sellerEmail && (
                                        <p className="text-red-500 text-sm mt-1">{errors.sellerEmail.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Country</label>
                                    <select
                                        className="w-full px-4 py-4 rounded-full focus:outline-none border border-gray-200 bg-white"
                                        value={invoiceData.seller.country}
                                        onChange={(e) => handleChange({ target: { name: "country", value: e.target.value } }, "seller")}
                                    >
                                        <option value="">Select a country</option>
                                        <option>Pakistan</option>
                                        <option>India</option>
                                        <option>USA</option>
                                        <option>Europe</option>
                                        <option>other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <label className="text-xl font-bold mb-2">To</label>
                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Name *</label>
                                    <input
                                        className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                            errors.buyerName ? "border-red-500" : "border-gray-200"
                                        } bg-white`}
                                        type="text"
                                        placeholder="name (required)"
                                        value={invoiceData.buyer.name}
                                        {...register("buyerName", {
                                            required: { value: true, message: "Buyer name is required" },
                                            minLength: { value: 3, message: "Name must be at least 3 characters" },
                                            maxLength: { value: 20, message: "Cannot be more than 20 characters" },
                                            onChange: (e) => handleChange({ target: { name: "name", value: e.target.value } }, "buyer"),
                                        })}
                                    />
                                    {errors.buyerName && (
                                        <p className="text-red-500 text-sm mt-1">{errors.buyerName.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Address *</label>
                                    <textarea
                                        className={`w-full px-4 py-4 rounded-2xl focus:outline-none border ${
                                            errors.buyerAddress ? "border-red-500" : "border-gray-200"
                                        } bg-white`}
                                        placeholder="address"
                                        rows="2"
                                        value={invoiceData.buyer.address}
                                        {...register("buyerAddress", {
                                            required: { value: true, message: "Address is required" },
                                            minLength: { value: 4, message: "Address must be at least 4 characters" },
                                            maxLength: { value: 50, message: "Cannot be more than 50 characters" },
                                            onChange: (e) => handleChange({ target: { name: "address", value: e.target.value } }, "buyer"),
                                        })}
                                    />
                                    {errors.buyerAddress && (
                                        <p className="text-red-500 text-sm mt-1">{errors.buyerAddress.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Email *</label>
                                    <input
                                        className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                            errors.buyerEmail ? "border-red-500" : "border-gray-200"
                                        } bg-white`}
                                        type="email"
                                        placeholder="email"
                                        value={invoiceData.buyer.email}
                                        {...register("buyerEmail", {
                                            required: { value: true, message: "Email is required" },
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: "Invalid email address",
                                            },
                                            onChange: (e) => handleChange({ target: { name: "email", value: e.target.value } }, "buyer"),
                                        })}
                                    />
                                    {errors.buyerEmail && (
                                        <p className="text-red-500 text-sm mt-1">{errors.buyerEmail.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-gray-600 text-sm mb-1">Country</label>
                                    <select
                                        className="w-full px-4 py-4 rounded-full focus:outline-none border border-gray-200 bg-white"
                                        value={invoiceData.buyer.country}
                                        onChange={(e) => handleChange({ target: { name: "country", value: e.target.value } }, "buyer")}
                                    >
                                        <option value="">Select a country</option>
                                        <option>Pakistan</option>
                                        <option>India</option>
                                        <option>USA</option>
                                        <option>Europe</option>
                                        <option>other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Invoice Number *</label>
                                <input
                                    className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                        errors.invoiceNumber ? "border-red-500" : "border-gray-200"
                                    } bg-white`}
                                    type="text"
                                    placeholder="INV-001"
                                    value={invoiceData.invoiceDetails.invoiceNumber}
                                    {...register("invoiceNumber", {
                                        required: { value: true, message: "Invoice number is required" },
                                        minLength: { value: 3, message: "Must be at least 3 characters" },
                                        maxLength: { value: 20, message: "Cannot be more than 20 characters" },
                                        onChange: (e) => handleChange({ target: { name: "invoiceNumber", value: e.target.value } }, "invoiceDetails"),
                                    })}
                                />
                                {errors.invoiceNumber && (
                                    <p className="text-red-500 text-sm mt-1">{errors.invoiceNumber.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Issue Date *</label>
                                <input
                                    className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                        errors.issueDate ? "border-red-500" : "border-gray-200"
                                    } bg-white`}
                                    type="date"
                                    value={invoiceData.invoiceDetails.issueDate}
                                    {...register("issueDate", {
                                        required: { value: true, message: "Issue date is required" },
                                        onChange: (e) => handleChange({ target: { name: "issueDate", value: e.target.value } }, "invoiceDetails"),
                                    })}
                                />
                                {errors.issueDate && (
                                    <p className="text-red-500 text-sm mt-1">{errors.issueDate.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Due Date *</label>
                                <input
                                    className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                        errors.dueDate ? "border-red-500" : "border-gray-200"
                                    } bg-white`}
                                    type="date"
                                    value={invoiceData.invoiceDetails.dueDate}
                                    {...register("dueDate", {
                                        required: { value: true, message: "Due date is required" },
                                        onChange: (e) => handleChange({ target: { name: "dueDate", value: e.target.value } }, "invoiceDetails"),
                                    })}
                                />
                                {errors.dueDate && (
                                    <p className="text-red-500 text-sm mt-1">{errors.dueDate.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Currency *</label>
                                <select
                                    className={`w-full px-4 py-4 rounded-full focus:outline-none border ${
                                        errors.currency ? "border-red-500" : "border-gray-200"
                                    } bg-white`}
                                    value={invoiceData.invoiceDetails.currency}
                                    {...register("currency", {
                                        required: { value: true, message: "Currency is required" },
                                        onChange: (e) => handleChange({ target: { name: "currency", value: e.target.value } }, "invoiceDetails"),
                                    })}
                                >
                                    <option value="">Select Currency</option>
                                    <option>PKR</option>
                                    <option>INR</option>
                                    <option>USD</option>
                                    <option>EUR</option>
                                </select>
                                {errors.currency && (
                                    <p className="text-red-500 text-sm mt-1">{errors.currency.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="mt-3">
                            <p className="text-xl font-bold mb-3">Items</p>
                            {invoiceData.items &&
                                invoiceData.items.map((item, index) => (
                                    <div key={index} className="mb-4">
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <input
                                                className="w-full px-4 py-4 rounded-full focus:outline-none border border-gray-200 bg-white"
                                                type="text"
                                                placeholder="Title"
                                                value={item.title}
                                                name="title"
                                                onChange={(e) => handleItemsChange(e, index)}
                                            />
                                            <input
                                                className="w-full px-4 py-4 rounded-full focus:outline-none border border-gray-200 bg-white"
                                                type="number"
                                                placeholder="Quantity"
                                                value={item.quantity}
                                                name="quantity"
                                                onChange={(e) => handleItemsChange(e, index)}
                                            />
                                            <input
                                                className="w-full px-4 py-4 rounded-full focus:outline-none border border-gray-200 bg-white"
                                                type="number"
                                                placeholder="Price"
                                                value={item.price}
                                                name="price"
                                                onChange={(e) => handleItemsChange(e, index)}
                                            />
                                        </div>
                                        <div className="flex justify-between gap-3 mt-3 mb-4">
                                            <button
                                                type="button"
                                                onClick={addItem}
                                                className="text-lg font-bold text-purple-600 hover:text-purple-800"
                                            >
                                                Add Item +
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => deleteItem(index)}
                                                className="px-6 py-2 text-white bg-purple-600 rounded-full hover:bg-purple-700"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-3">
                                <p className="text-xl font-bold text-gray-500">SubTotal</p>
                                <p className="text-xl font-bold text-gray-500">TAX (%)</p>
                                <p className="text-xl font-bold text-gray-500">Total</p>
                            </div>
                            <div className="space-y-3">
                                <p className="w-full bg-gray-200 p-3 rounded-full text-right">
                                    {subTotal ? subTotal.toFixed(2) : 0}
                                </p>
                                <input
                                    className="w-full px-4 py-3 rounded-full focus:outline-none border border-gray-200 bg-white"
                                    type="number"
                                    value={tax}
                                    onChange={(e) => setTax(parseFloat(e.target.value) || 0)}
                                    placeholder="Enter tax % in numbers"
                                />
                                <p className="w-full bg-gray-200 p-3 rounded-full text-right">
                                    {Total ? Total.toFixed(2) : 0}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Bank Details (Optional)</label>
                                <textarea
                                    className="w-full px-4 py-4 rounded-2xl focus:outline-none border border-gray-200 bg-white"
                                    rows="3"
                                    placeholder="Bank account number, IBAN, bank name, etc."
                                    value={invoiceData.bankDetails}
                                    onChange={(e) => handleChange({ target: { name: "bankDetails", value: e.target.value } }, "bankDetails")}
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">PayPal Details (Optional)</label>
                                <textarea
                                    className="w-full px-4 py-4 rounded-2xl focus:outline-none border border-gray-200 bg-white"
                                    rows="3"
                                    placeholder="PayPal email or payment link"
                                    value={invoiceData.paypalDetails}
                                    onChange={(e) => handleChange({ target: { name: "paypalDetails", value: e.target.value } }, "paypalDetails")}
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Additional Notes</label>
                                <textarea
                                    className="w-full px-4 py-4 rounded-2xl focus:outline-none border border-gray-200 bg-white"
                                    rows="3"
                                    placeholder="Notes or special instructions"
                                    value={invoiceData.notes}
                                    onChange={(e) => handleChange({ target: { name: "notes", value: e.target.value } }, "notes")}
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Terms & Conditions</label>
                                <textarea
                                    className="w-full px-4 py-4 rounded-2xl focus:outline-none border border-gray-200 bg-white"
                                    rows="3"
                                    placeholder="Payment terms, late fees, etc."
                                    value={invoiceData.terms}
                                    onChange={(e) => handleChange({ target: { name: "terms", value: e.target.value } }, "terms")}
                                />
                            </div>
                        </div>

                        <div className="flex justify-center mt-8">
                            <button
                                type="submit"
                                disabled={isGenerating}
                                className="px-8 py-3 bg-purple-600 text-white rounded-full text-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isGenerating ? "Generating..." : "Generate Invoice"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default InvoiceGenerator;