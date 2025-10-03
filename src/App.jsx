import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { useForm } from "react-hook-form";

function App() {
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
    reset,
  } = useForm({
    mode: "onSubmit",
  });

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
    reset();
  };

  return (
    <>
      <h1>New app</h1>
      <form
        className="container mt-4"
        style={{ maxWidth: "500px" }}
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="mb-3">
          <label htmlFor="firstName" className="form-label">
            First Name
          </label>
          <input
            {...register("firstName", {
              required: "This is a required field",
              minLength: {
                value: 5,
                message: "5 symbols minimum",
              },
            })}
            type="text"
            className="form-control"
            id="firstName"
            placeholder="Enter first name"
          />
          <div>
            {errors?.firstName && (
              <p style={{ color: "red" }}>{errors?.firstName?.message}</p>
            )}
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="lastName" className="form-label">
            Last Name
          </label>
          <input
            {...register("lastName", {
              required: "This is a required field",
              minLength: {
                value: 5,
                message: "5 symbols minimum",
              },
            })}
            type="text"
            className="form-control"
            id="lastName"
            placeholder="Enter last name"
          />
          <div>
            {errors?.lastName && (
              <p style={{ color: "red" }}>{errors?.lastName?.message}</p>
            )}
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter email"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={!isValid}>
          Submit
        </button>
      </form>
    </>
  );
}

export default App;
