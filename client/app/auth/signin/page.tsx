'use-client'
import React from 'react'

import SigninForm from './signinForm'

const SignInPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-[#c4c4c4] px-4">
      <section className="max-w-md w-full bg-gray-100 rounded-xl shadow-lg p-8 mt-10">
        <SigninForm />
      </section>
    </div>
  )
}

export default SignInPage;