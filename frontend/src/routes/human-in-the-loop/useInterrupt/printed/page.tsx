// printed on the page verbatim — NOT compiled or imported by this repo (React; nothing on a Vue page can run it).
// Step 3 "Handle the interrupt in your frontend" — app/page.tsx
import { useInterrupt } from "@copilotkit/react-core/v2";
// ...

const YourMainContent = () => {
  // ...
  // styles omitted for brevity
  useInterrupt({
    render: ({ event, resolve }) => (
      <div>
        <p>{event.value}</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          resolve((e.target as HTMLFormElement).response.value);
        }}>
          <input type="text" name="response" placeholder="Enter your response" />
          <button type="submit">Submit</button>
        </form>
      </div>
    )
  });
  // ...

  return <div>{/* ... */}</div>
}
