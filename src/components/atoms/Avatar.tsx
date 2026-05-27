interface AvatarProps {
  name?: string | null;
  size?: 'sm' | 'md';
}

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const initial = name?.charAt(0).toUpperCase() ?? '?';
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm' };

  return (
    <div
      className={`${sizes[size]} rounded-full bg-blue-600 text-white flex items-center justify-center font-medium`}
    >
      {initial}
    </div>
  );
}
