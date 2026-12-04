export function calculateSuggestedPrice(features, priceField = 'price') {
    return features.reduce(
        (total, feature) => total + Number(feature[priceField] || 0),
        0
    )
}