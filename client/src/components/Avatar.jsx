export default function Avatar({ user, size = 42 }) {
  const initials = user?.name
    ?.split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'PF';

  return (
    <div className="avatar" style={{ width: size, height: size, background: user?.avatarColor || '#14b8a6' }}>
      {initials}
    </div>
  );
}

