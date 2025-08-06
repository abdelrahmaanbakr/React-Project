import { useFormik } from "formik";
import * as yup from 'yup';
import React from "react";
import Navbar from "../Navbar/Navbar";

export default function Regist() {

 
  function signUp(values) {
    console.log(values);
  }

  const passregex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

  const schema = yup.object({
    name: yup.string().required('*name is required').min(3, 'minimum 3 characters').max(20, 'maximum 20 characters'),
    email: yup.string().required('*email is required').email('Enter a valid email'),
    password: yup.string().required('password is required').matches(passregex, 'Enter a valid password'),
    repassword: yup.string().required('repassword is required').oneOf([yup.ref('password')], 'repassword must match password')
  });


  let formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      repassword: ''
    },
    onSubmit: signUp,
    validationSchema: schema,
  });

  return (
    <>

    

    <div className="container my-5">
      <h3 className="mb-4">Register Now</h3>
      <form onSubmit={formik.handleSubmit}>

        <div className="form-floating mb-3">
          <input className="form-control" type="text" placeholder="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} name="name" />
          <label>name</label>
         {formik.errors.name && formik.touched.name &&(
            <div className="text-danger">{formik.errors.name}</div>
         )
         }
        </div>

        <div className="form-floating mb-3">
          <input className="form-control" type="email" placeholder="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}  name="email" />
          <label>email address</label>
          {formik.errors.email && formik.touched.email && (
            <div className="text-danger">{formik.errors.email}</div>
          )}
        </div>

        <div className="form-floating mb-3">
          <input className="form-control" type="password" placeholder="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} name="password" />
          <label>password</label>
          {formik.errors.password && formik.touched.password && (
            <div className="text-danger">{formik.errors.password}</div>
          )}
        </div>

        <div className="form-floating mb-3">
          <input className="form-control" type="password" placeholder="Re-password" value={formik.values.repassword} onChange={formik.handleChange} onBlur={formik.handleBlur} name="repassword" />
          <label>Re-password</label>
          {formik.errors.repassword && formik.touched.repassword && (
            <div className="text-danger">{formik.errors.repassword}</div>
          )}
        </div>

        <input className="btn btn-primary" type="submit" value="Submit" />
      </form>
    </div>
    
    
    </>
    
  );
}
