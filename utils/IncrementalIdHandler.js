module.exports = {
    IncrementalId: function (data) {
        if (data.length === 0) return 1;
        let maxId = Math.max(...data.map(item => item.id));
        return maxId + 1;
    }
}
