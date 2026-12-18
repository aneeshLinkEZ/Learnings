import ExpandableText from "../components/ExpandableText";
import Onboarding from "../components/Onboarding";
import TermsAndConditions from "../components/TermsAndConditions";

const PlaygroundPage = () => {
  // return <Onboarding />;
  // return <TermsAndConditions />
  // return <ExpandableText text="Short Text By Aneesh" />
  // const text = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, perferendis. In ullam inventore doloremque nobis hic reiciendis blanditiis, vel laborum sequi beatae tempore minima nulla explicabo dolor dolores autem? Delectus, ea, eos quia totam molestias possimus voluptatum debitis tempore, quasi alias reprehenderit? Debitis nihil inventore odit voluptas tenetur fugiat consectetur quisquam architecto, est, modi molestias hic reprehenderit omnis illum quae doloremque, sunt labore nulla quas? Voluptatum, a laborum. Qui numquam quas laboriosam iste ducimus, harum rem unde ex illum repudiandae modi tempore magni id earum nobis libero ullam quaerat reiciendis porro non doloremque voluptatum aut obcaecati quibusdam. Ipsam, dolor quibusdam."
  const text = 'short text by aneesh'
  return <ExpandableText text={text} />
};

export default PlaygroundPage;
