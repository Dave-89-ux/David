// "use client";

// import React, { useState } from "react";

// export default function RegisterForm() {
//  const [name, setName] = useState("");
//  const [email, setEmail] = useState("");
//  const [password, setPassword] = useState("");
//  const [touched, setTouched] = useState({ name: false, email: false, password: false });
//  const [submitted, setSubmitted] = useState(false);

//  const nameIsValid = name.trim().length >= 2;
//  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//  const emailIsValid = emailRegex.test(email);
//  const passwordChecks = {
//    length: password.length >= 8,
//    lower: /[a-z]/.test(password),
//    upper: /[A-Z]/.test(password),
//    number: /[0-9]/.test(password),
//    special: /[^A-Za-z0-9]/.test(password),
//  };
//  const passwordIsValid = Object.values(passwordChecks).every(Boolean);

//  const formIsValid = nameIsValid && emailIsValid && passwordIsValid;

//  function handleSubmit(e) {
//    e.preventDefault();
//    setTouched({ name: true, email: true, password: true });
//    if (!formIsValid) return;

//    // Log form data to console as requested
//    console.log("Registration form submitted:", { name, email, password });

//    setSubmitted(true);
//    setName("");
//    setEmail("");
//    setPassword("");
//    setTouched({ name: false, email: false, password: false });
//  }

//  return (
//    <div>
//      {submitted ? (
//        <div className="mb-4 p-4 rounded bg-green-50 text-green-800 border border-green-100">
//          Registration successful.
//        </div>
//      ) : null}

//      <form onSubmit={handleSubmit} noValidate>
//        <div className="mb-4">
//          <label className="block text-sm font-medium mb-1" htmlFor="name">
//            Full name
//          </label>
//          <input
//            id="name"
//            value={name}
//            onChange={(e) => setName(e.target.value)}
//            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
//            type="text"
//            placeholder="Your full name"
//            className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring ${
//              touched.name && !nameIsValid ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-indigo-200"
//            }`}
//            aria-invalid={touched.name && !nameIsValid}
//            aria-describedby="name-error"
//          />
//          {touched.name && !nameIsValid ? (
//            <p id="name-error" className="mt-1 text-sm text-red-600">
//              Name must be at least 2 characters.
//            </p>
//          ) : null}
//        </div>

//        <div className="mb-4">
//          <label className="block text-sm font-medium mb-1" htmlFor="email">
//            Email
//          </label>
//          <input
//            id="email"
//            value={email}
//            onChange={(e) => setEmail(e.target.value)}
//            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
//            type="email"
//            placeholder="you@example.com"
//            className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring ${
//              touched.email && !emailIsValid ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-indigo-200"
//            }`}
//            aria-invalid={touched.email && !emailIsValid}
//            aria-describedby="email-error"
//          />
//          {touched.email && !emailIsValid ? (
//            <p id="email-error" className="mt-1 text-sm text-red-600">
//              Enter a valid email address.
//            </p>
//          ) : null}
//        </div>

//        <div className="mb-4">
//          <label className="block text-sm font-medium mb-1" htmlFor="password">
//            Password
//          </label>
//          <input
//            id="password"
//            value={password}
//            onChange={(e) => setPassword(e.target.value)}
//            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
//            type="password"
//            placeholder="Enter a strong password"
//            className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring ${
//              touched.password && !passwordIsValid ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-indigo-200"
//            }`}
//            aria-invalid={touched.password && !passwordIsValid}
//            aria-describedby="password-requirements"
//          />

//          <div id="password-requirements" className="mt-2 text-sm">
//            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
//              <li className={passwordChecks.length ? "text-green-600" : "text-gray-500"}>
//                {passwordChecks.length ? "✔" : "•"} At least 8 characters
//              </li>
//              <li className={passwordChecks.upper ? "text-green-600" : "text-gray-500"}>
//                {passwordChecks.upper ? "✔" : "•"} 1 uppercase letter
//              </li>
//              <li className={passwordChecks.lower ? "text-green-600" : "text-gray-500"}>
//                {passwordChecks.lower ? "✔" : "•"} 1 lowercase letter
//              </li>
//              <li className={passwordChecks.number ? "text-green-600" : "text-gray-500"}>
//                {passwordChecks.number ? "✔" : "•"} 1 number
//              </li>
//              <li className={passwordChecks.special ? "text-green-600" : "text-gray-500"}>
//                {passwordChecks.special ? "✔" : "•"} 1 special character
//              </li>
//            </ul>
//          </div>

//          {touched.password && !passwordIsValid ? (
//            <p className="mt-2 text-sm text-red-600">Password does not meet all requirements.</p>
//          ) : null}
//        </div>

//        <div className="flex items-center justify-between gap-4">
//          <button
//            type="submit"
//            disabled={!formIsValid}
//            className={`rounded-md px-4 py-2 text-white font-medium ${
//              formIsValid ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-300 cursor-not-allowed"
//            }`}
//          >
//            Register
//          </button>

//          <button
//            type="button"
//            onClick={() => {
//              setName("");
//              setEmail("");
//              setPassword("");
//              setTouched({ name: false, email: false, password: false });
//              setSubmitted(false);
//            }}
//            className="text-sm text-gray-600 underline"
//          >
//            Reset
//          </button>
//        </div>
//      </form>
//    </div>
//  );
// }

"use client";

import React, { useState } from "react";

export default function Loginform() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailIsValid = emailRegex.test(email);
  const passwordChecks = {
    length: password.length >= 8,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
  const passwordIsValid = Object.values(passwordChecks).every(Boolean);

  const formIsValid = emailIsValid && passwordIsValid;

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!formIsValid) return;

    console.log("Registration form submitted:", { email, password });

    setSubmitted(true);
    setEmail("");
    setPassword("");
    setTouched({ name: false, email: false, password: false });

    // submit to API 
    const res= await fetch('api/getuser')
    // convert the API response back to object
    const data=await res.json()
  }

  return (
    <div>
      {submitted ? (
        <div className="mb-4 p-4 rounded bg-green-50 text-green-800 border border-green-100">
          Login successful.
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          {" "}
          <label className="block text-sm font-bold mb-1" htmlFor="email">
            Email{" "}
          </label>{" "}
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            type="email"
            placeholder="you@example.com"
            className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring ${
              touched.email && !emailIsValid
                ? "border-red-400 focus:ring-red-200"
                : "border-gray-200 focus:ring-indigo-200"
            }`}
            aria-invalid={touched.email && !emailIsValid}
            aria-describedby="email-error"
          />
          {touched.email && !emailIsValid ? (
            <p id="email-error" className="mt-1 text-sm text-red-600">
              Enter a valid email address.
            </p>
          ) : null}
          <div className="mb-4">
            {" "}
            <label
              className="block text-sm font-bold mb-1"
              htmlFor="password"
            >
              Password{" "}
            </label>{" "}
            <input
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              type="password"
              placeholder="Enter your password"
              className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring ${
                touched.password && !passwordIsValid
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-200 focus:ring-indigo-200"
              }`}
              aria-invalid={touched.password && !passwordIsValid}
              aria-describedby="password-requirements"
            />
            {touched.password && !passwordIsValid ? (
              <p className="mt-2 text-sm text-red-600">
                Password does not meet all requirements.
              </p>
            ) : null}
          </div>
          <div className="text-sm text-gray-600 underline">
            <button
              type="submit"
              disabled={!formIsValid}
              className={`rounded-md px-4 py-2 text-white font-medium w-full mt-5 ${
                formIsValid
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
