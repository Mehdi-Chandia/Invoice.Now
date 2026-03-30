import React from "react";
import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Image,
    Font,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
    page: {
        fontFamily: "Helvetica",
        fontSize: 10,
        padding: 40,
        backgroundColor: "#ffffff",
        color: "#374151",
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 32,
        paddingBottom: 20,
        borderBottomWidth: 2,
        borderBottomColor: "#7c3aed",
    },
    logoBlock: {
        flexDirection: "column",
        gap: 6,
    },
    logo: {
        width: 64,
        height: 64,
        objectFit: "contain",
        marginBottom: 6,
        borderRadius: 6,
    },
    companyName: {
        fontSize: 18,
        fontFamily: "Helvetica-Bold",
        color: "#7c3aed",
    },
    invoiceLabel: {
        fontSize: 28,
        fontFamily: "Helvetica-Bold",
        color: "#1f2937",
        textAlign: "right",
    },
    invoiceNumber: {
        fontSize: 11,
        color: "#6b7280",
        textAlign: "right",
        marginTop: 4,
    },

    partiesRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 28,
        gap: 16,
    },
    partyBlock: {
        flex: 1,
        backgroundColor: "#f9fafb",
        borderRadius: 8,
        padding: 14,
        borderLeftWidth: 3,
        borderLeftColor: "#7c3aed",
    },
    partyLabel: {
        fontSize: 8,
        fontFamily: "Helvetica-Bold",
        textTransform: "uppercase",
        color: "#7c3aed",
        letterSpacing: 1,
        marginBottom: 6,
    },
    partyName: {
        fontSize: 12,
        fontFamily: "Helvetica-Bold",
        color: "#111827",
        marginBottom: 3,
    },
    partyDetail: {
        fontSize: 9,
        color: "#6b7280",
        marginBottom: 2,
        lineHeight: 1.4,
    },

    metaRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        marginBottom: 24,
        gap: 12,
    },
    metaCell: {
        backgroundColor: "#f3f4f6",
        borderRadius: 6,
        padding: "8 12",
        minWidth: 100,
        alignItems: "center",
    },
    metaLabel: {
        fontSize: 8,
        color: "#9ca3af",
        fontFamily: "Helvetica-Bold",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 3,
    },
    metaValue: {
        fontSize: 10,
        fontFamily: "Helvetica-Bold",
        color: "#1f2937",
    },

    tableTitle: {
        fontSize: 12,
        fontFamily: "Helvetica-Bold",
        color: "#1f2937",
        marginBottom: 8,
    },
    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#7c3aed",
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    tableHeaderText: {
        fontFamily: "Helvetica-Bold",
        fontSize: 9,
        color: "#ffffff",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    tableRow: {
        flexDirection: "row",
        paddingVertical: 9,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
        backgroundColor: "#ffffff",
    },
    tableRowAlt: {
        backgroundColor: "#f9fafb",
    },
    colTitle: { flex: 3 },
    colQty: { flex: 1, textAlign: "center" },
    colPrice: { flex: 1.5, textAlign: "right" },
    colAmount: { flex: 1.5, textAlign: "right" },
    cellText: {
        fontSize: 9.5,
        color: "#374151",
    },
    cellTextBold: {
        fontSize: 9.5,
        fontFamily: "Helvetica-Bold",
        color: "#111827",
    },

    totalsBlock: {
        marginTop: 16,
        alignSelf: "flex-end",
        width: 240,
    },
    totalsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
    },
    totalsLabel: {
        fontSize: 10,
        color: "#6b7280",
    },
    totalsValue: {
        fontSize: 10,
        fontFamily: "Helvetica-Bold",
        color: "#374151",
    },
    totalFinalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingHorizontal: 12,
        backgroundColor: "#7c3aed",
        borderBottomLeftRadius: 6,
        borderBottomRightRadius: 6,
        marginTop: 1,
    },
    totalFinalLabel: {
        fontSize: 12,
        fontFamily: "Helvetica-Bold",
        color: "#ffffff",
    },
    totalFinalValue: {
        fontSize: 12,
        fontFamily: "Helvetica-Bold",
        color: "#ffffff",
    },

    optionalGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        marginTop: 24,
    },
    optionalBlock: {
        flex: 1,
        minWidth: "45%",
        backgroundColor: "#f9fafb",
        borderRadius: 6,
        padding: 12,
        borderTopWidth: 2,
        borderTopColor: "#ddd6fe",
    },
    optionalLabel: {
        fontSize: 8,
        fontFamily: "Helvetica-Bold",
        textTransform: "uppercase",
        color: "#7c3aed",
        letterSpacing: 1,
        marginBottom: 5,
    },
    optionalText: {
        fontSize: 9,
        color: "#4b5563",
        lineHeight: 1.5,
    },

    footer: {
        marginTop: 32,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: "#e5e7eb",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    footerText: {
        fontSize: 8,
        color: "#9ca3af",
    },
    footerBrand: {
        fontSize: 8,
        color: "#c4b5fd",
        fontFamily: "Helvetica-Bold",
    },
});

const fmt = (num, currency = "") => {
    const symbol = { USD: "$", EUR: "€", PKR: "₨", INR: "₹" }[currency] || "";
    return `${symbol}${Number(num).toFixed(2)}`;
};

const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

const InvoicePDF = ({ invoiceData, tax = 0 }) => {
    const { seller, buyer, invoiceDetails, companyDetails, items = [] } = invoiceData;
    const currency = invoiceDetails?.currency || "";

    const subTotal = items.reduce(
        (acc, item) => acc + (Number(item.quantity) || 0) * (Number(item.price) || 0),
        0
    );
    const taxAmount = (subTotal * tax) / 100;
    const total = subTotal + taxAmount;

    let logoSrc = null;
    if (companyDetails?.logo) {
        if (typeof companyDetails.logo === "string") {
            logoSrc = companyDetails.logo;
        } else if (companyDetails.logo instanceof File || companyDetails.logo instanceof Blob) {
            logoSrc = companyDetails.logo;
        }
    }

    const hasBank = invoiceData.bankDetails && invoiceData.bankDetails.trim();
    const hasPaypal = invoiceData.paypalDetails && invoiceData.paypalDetails.trim();
    const hasNotes = invoiceData.notes && invoiceData.notes.trim();
    const hasTerms = invoiceData.terms && invoiceData.terms.trim();

    return (
        <Document
            title={`Invoice ${invoiceDetails?.invoiceNumber || ""}`}
            author={companyDetails?.companyName || ""}
        >
            <Page size="A4" style={styles.page}>

                <View style={styles.header}>
                    <View style={styles.logoBlock}>
                        {logoSrc && <Image src={logoSrc} style={styles.logo} />}
                        <Text style={styles.companyName}>
                            {companyDetails?.companyName || "Your Company"}
                        </Text>
                    </View>
                    <View>
                        <Text style={styles.invoiceLabel}>INVOICE</Text>
                        <Text style={styles.invoiceNumber}>
                            #{invoiceDetails?.invoiceNumber || "—"}
                        </Text>
                    </View>
                </View>

                <View style={styles.metaRow}>
                    <View style={styles.metaCell}>
                        <Text style={styles.metaLabel}>Issue Date</Text>
                        <Text style={styles.metaValue}>{formatDate(invoiceDetails?.issueDate)}</Text>
                    </View>
                    <View style={styles.metaCell}>
                        <Text style={styles.metaLabel}>Due Date</Text>
                        <Text style={styles.metaValue}>{formatDate(invoiceDetails?.dueDate)}</Text>
                    </View>
                    <View style={styles.metaCell}>
                        <Text style={styles.metaLabel}>Currency</Text>
                        <Text style={styles.metaValue}>{currency || "—"}</Text>
                    </View>
                </View>

                <View style={styles.partiesRow}>
                    <View style={styles.partyBlock}>
                        <Text style={styles.partyLabel}>From</Text>
                        <Text style={styles.partyName}>{seller?.name || "—"}</Text>
                        <Text style={styles.partyDetail}>{seller?.address || ""}</Text>
                        <Text style={styles.partyDetail}>{seller?.email || ""}</Text>
                        {seller?.country ? (
                            <Text style={styles.partyDetail}>{seller.country}</Text>
                        ) : null}
                    </View>

                    <View style={styles.partyBlock}>
                        <Text style={styles.partyLabel}>Bill To</Text>
                        <Text style={styles.partyName}>{buyer?.name || "—"}</Text>
                        <Text style={styles.partyDetail}>{buyer?.address || ""}</Text>
                        <Text style={styles.partyDetail}>{buyer?.email || ""}</Text>
                        {buyer?.country ? (
                            <Text style={styles.partyDetail}>{buyer.country}</Text>
                        ) : null}
                    </View>
                </View>

                <Text style={styles.tableTitle}>Items</Text>

                <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderText, styles.colTitle]}>Description</Text>
                    <Text style={[styles.tableHeaderText, styles.colQty]}>Qty</Text>
                    <Text style={[styles.tableHeaderText, styles.colPrice]}>Unit Price</Text>
                    <Text style={[styles.tableHeaderText, styles.colAmount]}>Amount</Text>
                </View>

                {items.map((item, idx) => (
                    <View
                        key={idx}
                        style={[styles.tableRow, idx % 2 !== 0 && styles.tableRowAlt]}
                    >
                        <Text style={[styles.cellTextBold, styles.colTitle]}>
                            {item.title || "—"}
                        </Text>
                        <Text style={[styles.cellText, styles.colQty]}>
                            {item.quantity || 0}
                        </Text>
                        <Text style={[styles.cellText, styles.colPrice]}>
                            {fmt(item.price || 0, currency)}
                        </Text>
                        <Text style={[styles.cellText, styles.colAmount]}>
                            {fmt((Number(item.quantity) || 0) * (Number(item.price) || 0), currency)}
                        </Text>
                    </View>
                ))}

                <View style={styles.totalsBlock}>
                    <View style={styles.totalsRow}>
                        <Text style={styles.totalsLabel}>Subtotal</Text>
                        <Text style={styles.totalsValue}>{fmt(subTotal, currency)}</Text>
                    </View>
                    {tax > 0 && (
                        <View style={styles.totalsRow}>
                            <Text style={styles.totalsLabel}>Tax ({tax}%)</Text>
                            <Text style={styles.totalsValue}>{fmt(taxAmount, currency)}</Text>
                        </View>
                    )}
                    <View style={styles.totalFinalRow}>
                        <Text style={styles.totalFinalLabel}>TOTAL DUE</Text>
                        <Text style={styles.totalFinalValue}>{fmt(total, currency)}</Text>
                    </View>
                </View>

                {(hasBank || hasPaypal || hasNotes || hasTerms) && (
                    <View style={styles.optionalGrid}>
                        {hasBank && (
                            <View style={styles.optionalBlock}>
                                <Text style={styles.optionalLabel}>Bank Details</Text>
                                <Text style={styles.optionalText}>{invoiceData.bankDetails}</Text>
                            </View>
                        )}
                        {hasPaypal && (
                            <View style={styles.optionalBlock}>
                                <Text style={styles.optionalLabel}>PayPal</Text>
                                <Text style={styles.optionalText}>{invoiceData.paypalDetails}</Text>
                            </View>
                        )}
                        {hasNotes && (
                            <View style={styles.optionalBlock}>
                                <Text style={styles.optionalLabel}>Notes</Text>
                                <Text style={styles.optionalText}>{invoiceData.notes}</Text>
                            </View>
                        )}
                        {hasTerms && (
                            <View style={styles.optionalBlock}>
                                <Text style={styles.optionalLabel}>Terms & Conditions</Text>
                                <Text style={styles.optionalText}>{invoiceData.terms}</Text>
                            </View>
                        )}
                    </View>
                )}

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Thank you for your business!
                    </Text>
                    <Text style={styles.footerBrand}>
                        Generated with INVOICE.NOW
                    </Text>
                </View>

            </Page>
        </Document>
    );
};

export default InvoicePDF;