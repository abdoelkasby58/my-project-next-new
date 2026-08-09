type AboutParams = {
  text?: String;
};
function About(props: AboutParams) {
  return (
    <div>
      <h1 className="bg-amber-300 p-5 rounded-2xl text-[50px] font-bold">
        {props.text}
      </h1>
    </div>
  );
}
export default About;
