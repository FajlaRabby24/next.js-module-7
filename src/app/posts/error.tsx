"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

const Error = ({ error, reset }: ErrorProps) => {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p className="mb-3 ">{error?.message}</p>
      <button className="btn btn-error" onClick={() => reset()}>
        Reset
      </button>
    </div>
  );
};

export default Error;
