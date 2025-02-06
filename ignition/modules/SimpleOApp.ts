import {buildModule} from "@nomicfoundation/hardhat-ignition/modules";

const SimpleOAppModule = buildModule("SimpleOAppModule", (m) => {
  const simpleOApp = m.contract("SimpleOApp", []);

  return {simpleOApp};
});

export default SimpleOAppModule;
