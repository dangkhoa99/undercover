import { useNavigate } from 'react-router-dom';

/** Goes one step back in history. */
export const useBack = (): (() => void) => {
  const navigate = useNavigate();

  return () => {
    Promise.resolve(navigate(-1)).catch(reportError);
  };
};
