type DescriptionParams = {
  text?: String;
  textPragraph?: String;
};
function Description({ text, textPragraph }: DescriptionParams) {
  return (
    <div>
      <h1 className="text-[100px]">{text}</h1>

      <h1 className="text-[100px]">{textPragraph}</h1>
    </div>
  );
}
export default Description;
