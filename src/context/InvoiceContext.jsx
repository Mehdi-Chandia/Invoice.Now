import {createContext, useContext, useState} from "react";

const InvoiceContext=createContext()

export const InvoiceProvider=({children}) => {
    const [invoiceData,setInvoiceData]=useState({
        seller:{
            name:"",
            address:"",
            email:"",
            country:""},
        buyer:{
            name:"",
            address:"",
            email:"",
            country:""},
        invoiceDetails:{
            invoiceNumber:"",
            issueDate:"",
            dueDate:"",
            currency:"",
        },
        companyDetails:{
            logo:null,
            companyName:"",
        },
        items:[
            {title : "", quantity: "", price: "" },
        ],
        bankDetails:"",
        paypalDetails:"",
        notes:"",
        terms:"",
    })

    const handleChange=(e,section)=>{
        const {name, value} = e.target;
        setInvoiceData(prevState => {
            const current = prevState[section];
            if (typeof current !== "object" || current === null) {
                return { ...prevState, [section]: value };
            }
            return {
                ...prevState,
                [section]:{
                    ...current,
                    [name]: value
                }
            }
        })
    }

    const handleItemsChange = (e,index) => {
        const {name, value} = e.target;
        setInvoiceData(prev=>{
            const updatedItems=[...prev.items];
            updatedItems[index]={
                ...updatedItems[index],
                [name]: name == "quantity" || name =="price" ? Number(value) : value
            }
            return{
                ...prev,
                items:updatedItems,
            }
        })
    }

    const addItem=() => {
        setInvoiceData(prev=>{
            return{
                ...prev,
                items:[...prev.items, { title: "", quantity: "", price: "" }]
            }
        })
    }

    const deleteItem = (index) => {
        if(invoiceData.items.length == 1) return;
        setInvoiceData(prev=>{
            return {
                ...prev,
                items:prev.items.filter((_,i)=>i!==index),
            }
        })
    }

    const Data={
        invoiceData,
        addItem,
        deleteItem,
        setInvoiceData,
        handleChange,
        handleItemsChange
    }

    return (
        <InvoiceContext.Provider value={Data}>
            {children}
        </InvoiceContext.Provider>
    )
}

export const useInvoice=()=>{
    const invoice = useContext(InvoiceContext)
    if(!invoice){
        throw new Error("useInvoice context")
    }
    return invoice;
}