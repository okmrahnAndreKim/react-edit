import { getImageUrl } from '@/lib/utils';

const baseUrl = 'https://i.imgur.com/';
const person = {
  name: 'Gregorio Y. Zara',
  imageId: '7vQD0fP',
  imageSize: 's',
  theme: {
    backgroundColor: 'black',
    color: 'pink',
  },
};

export default function Todo() {
  return (
    <div style={person.theme}>
      <h2>{person.name}'s Todos</h2>
      <img src={getImageUrl(person)} alt={person.name} />
      <ul>
        <li>화상전화 개선</li>
        <li>항공학 강의 준비</li>
        <li>알코올 연료 엔진 작업</li>
      </ul>
    </div>
  );
}
