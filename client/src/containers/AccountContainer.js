const AccountContainer = () => {
  const user = JSON.parse(localStorage.getItem('authUser') || '{}');

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ color: 'rgb(148, 11, 86)', marginBottom: '12px' }}>Account Details</h2>
      <div style={{ background: '#fff', border: '1px solid rgb(236, 226, 226)', borderRadius: '8px', padding: '16px', maxWidth: '480px' }}>
        <p><strong>Name:</strong> {user.name || 'N/A'}</p>
        <p><strong>Email:</strong> {user.email || 'N/A'}</p>
      </div>
    </div>
  );
};

export default AccountContainer;
