


import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
    console.log("COOKIE:", req.cookies);

    const token = req.cookies.token;

    if (!token) {
        return res.json({
            success: false,
            message: "Not Authorized"
        });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = tokenDecode.id;
        next();

    } catch (error) {
        console.log("JWT ERROR:", error.message);
        return res.json({
            success: false,
            message: error.message
        });
    }
}

export default authUser
















