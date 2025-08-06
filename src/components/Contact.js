const Contact = () => {
  return (
    <div>
      <h1 className="font-bold text-3xl p-4 m-4">Hey Alll, please leave a message</h1>
      <form>
        <input
          type="text"
          className="border border-black p-2 m-2 rounded-md"
          placeholder="name"
        ></input>
        <input
          type="text"
          className="border border-black p-2 m-2 rounded-md"
          placeholder="message"
        ></input>
        <button className="border-2 border-black p-2 m-2 rounded-lg cursor-pointer">
          Submit
        </button>
      </form>
    </div>
  );
};
export default Contact;
