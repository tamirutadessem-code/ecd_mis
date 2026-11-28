// This is a mock database for now. Later, this will use Sequelize Models.
let childrenDatabase = [];

class ChildService {
    // Register a new child
    async createChild(childData) {
        const newChild = {
            id: Date.now().toString(), // Mock ID
            ...childData,
            status: 'Active',
            createdAt: new Date()
        };
        childrenDatabase.push(newChild);
        return newChild;
    }

    // Get all children
    async getAllChildren() {
        return childrenDatabase;
    }

    // Get a single child by ID
    async getChildById(id) {
        const child = childrenDatabase.find(c => c.id === id);
        if (!child) {
            throw new Error('Child not found');
        }
        return child;
    }
}

// Export as a singleton so it can be shared across the app
module.exports = new ChildService();