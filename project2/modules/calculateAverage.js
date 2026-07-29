function calculateAverage(grades) {
    const sum = grades.reduce((a, b) => a + b, 0);

    return sum / grades.length;
}

module.exports = calculateAverage;