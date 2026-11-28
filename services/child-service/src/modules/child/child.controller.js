const childService = require('./child.service');

class ChildController {
    // POST /children
    async registerChild(req, res, next) {
        try {
            const child = await childService.createChild(req.body);
            res.status(201).json({
                success: true,
                message: 'Child registered successfully',
                data: child
            });
        } catch (error) {
            next(error); 
            // Passes error to our global error handler
        }
    }

  // GET /children
    async getChildren(req, res, next) {
        try {
            const children = await childService.getAllChildren();
            res.status(200).json({
                success: true,
                count: children.length,
                data: children
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ChildController();