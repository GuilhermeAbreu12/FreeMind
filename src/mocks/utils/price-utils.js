export function calculateSuggestedPrice(features) {
    return features.reduce(
        (total, feature) => total + Number(feature.price || 0),
        0
    )
}