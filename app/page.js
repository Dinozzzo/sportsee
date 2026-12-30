import { userInfoMock, userActivityMock } from "@/data/mockData";

export default function Home() {
  return (
    <>
      <h1>SportSee</h1>
      <p>{userInfoMock.profile.firstName}</p>
    </>
  );
}
