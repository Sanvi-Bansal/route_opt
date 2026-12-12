import { useAuth } from '../context/AuthContext';

export default function Toast() {
  const { toast } = useAuth();
  if (!toast.visible) return null;
  return (
    <div className={`toast show${toast.type === 'success' ? ' success' : ''}`}>
      {toast.message}
    </div>
  );
}
