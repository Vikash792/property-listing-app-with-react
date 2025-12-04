const User = require('../Models/user.js');

module.exports.signupForm = async(req,res) =>{
    res.render('./User/signUp.ejs')
}

module.exports.signupUser = async(req,res) =>{
  try  {
    let{username,password,email} = req.body;
    const newUser = new User({
        username: username,
        email: email,
    })
     const registeredUser = await User.register(newUser,password);
      console.log(registeredUser);
      req.login(registeredUser, (err)=> {
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to WanderLust")
        res.redirect("/alllisting");
      })
     }
      catch(err)  {
        console.log(err)
        req.flash("error",err.message);
        res.redirect("/signup")
     }
    }

module.exports.loginForm = async(req,res) =>{
    res.render("./User/login.ejs");
}

module.exports.loginUser = async(req,res) =>{
    console.log("Logged in")
    console.log(req.user);
        req.flash("success","Welcome Back to WanderLust");
        let redirectUrl = res.locals.redirectUrl || "/alllisting" ;
        res.redirect(`${redirectUrl}`);
    }

module.exports.logoutUser = (req,res,next) =>{
    req.logout( (err) => {
        if(err){
            return next(err);
        }
        req.flash("success","logged you out!");
        res.redirect("/alllisting");
    })
}

module.exports.senduser = async(req,res,next) =>{
  if(!req.user){
    console.log("no user here")
  }
    res.json(req.user);
}