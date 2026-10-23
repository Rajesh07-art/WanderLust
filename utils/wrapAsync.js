module.exports = (fn) => {
    return (req, res, next) => {
        if (typeof fn !== 'function') {
            return next(new Error(`Route handler is undefined or not a function! Check your routes/controllers.`));
        }
        fn(req, res, next).catch(next);
    };
};