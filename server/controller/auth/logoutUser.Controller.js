export const logoutUserController = async (req, res, next) => {
  try {  
    res.clearCookie('token'); 
    return res.status(200).json({ status: 'success', message: 'Logged out' }) 
  } catch (error) {
    next(error)
  }
};
