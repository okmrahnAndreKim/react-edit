import { getImageUrl } from '@/lib/utils';

export default function Avatar({ person, size, border }) {
  return (
    <div>
      <div>
        <img
          className="rounded-full"
          src={getImageUrl(person, size)}
          alt={person.name}
        />
      </div>
      {/* <strong>{person.name}</strong> */}
    </div>
  );
}
