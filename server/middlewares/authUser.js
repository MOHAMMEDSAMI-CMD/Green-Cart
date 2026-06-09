


import jwt from 'jsonwebtoken';

// const authUser = async (req, res, next) => {
//     console.log("COOKIES RECEIVED:", req.cookies);
//     const { token } = req.cookies;

//     if (!token) {
//         return res.json({
//             success: false,
//             message: 'Not Authorized'
//         });
//     }


//     try {
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

//         if (tokenDecode.id) {
//             req.userId = tokenDecode.id;
//         } else {
//             return res.json({
//                 success: false,
//                 message: 'Not Authorized'
//             });
//         }

//         next();

//     } catch (error) {
//         return res.json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// export default authUser;



const authUser = async (req, res, next) => {
    console.log("COOKIE:", req.cookies);

    const token = req.cookies.token;

    console.log("TOKEN:", token);

    if (!token) {
        return res.json({
            success:false,
            message:"Not Authorized"
        });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = tokenDecode.id;

        next();

    } catch(error) {
        return res.json({
            success:false,
            message:error.message
        });
    }
}

export default authUser
















