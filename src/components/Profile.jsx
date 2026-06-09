import { getImageUrl } from '@/lib/utils';

export default function Profile({
  name,
  imageId,
  profession,
  awards,
  discover,
}) {
  return (
    <div className="border p-[20px] rounded-[8px] group">
      <h2 className="group-hover:text-point-color1 text-[24px] text-gray-600 font-[500]">
        {name}
      </h2>
      <img
        className="rounded-full mt-[10px]"
        src={getImageUrl(imageId)}
        alt={name}
      />
      <ul className="mt-[20px] list-disc pl-[15px]">
        <li className="text-[18px] text-gray-600">
          <strong className="font-[500] text-gray-600">Profession: </strong>
          {profession}
        </li>
        {/* 배열.join('구분기호')으로 문자열로 변경 */}
        <li className="text-[18px] text-gray-600">
          <strong className="font-[500] text-gray-600">
            Awards: {awards.length} {''}
          </strong>
          ({awards.join(', ')})
        </li>
        <li className="text-[18px] text-gray-600">
          <strong className="font-[500] text-gray-600">Discovered: </strong>
          {discover}
        </li>
      </ul>
    </div>
  );
}
