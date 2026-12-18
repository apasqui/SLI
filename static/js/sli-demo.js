/* ==========================================================================
   SLI in motion: an animated, clickable toy version of the method figure.
   The gate trajectories in DATA come from a real hard-concrete optimisation
   (Adam, 750 steps, all gates initialised open) of the toy tail model in
   logit() below, run offline in PyTorch at three values of lambda_z.
   ========================================================================== */
(function () {
  'use strict';
  var root = document.getElementById('sli-demo');
  if (!root) return;

  var D = {"a":[0.18,0.1,0.95,0.22,0.55,0.12,0.75,0.08,0.38,0.9,0.15,0.25,0.42,0.06,0.2,0.85,0.11,0.6,0.3,0.5,0.8,0.14,0.34,0.09],"w":[0.12,-0.1,0.02,0.08,1.4,0.15,0.0,-0.12,0.0,-0.05,0.1,-0.15,-1.3,0.05,0.18,0.03,-0.08,1.0,0.1,0.0,0.0,0.12,0.0,0.08],"R":[6,19,1.0],"C":[8,22,9.0],"B":-1.6,"eps":0.06,"runs":{"low":{"lam":0.01,"steps":750,"z":[[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],[100,98,100,100,100,100,100,98,100,100,100,100,100,100,100,100,97,100,100,100,95,100,100,100],[100,92,100,100,100,100,100,94,100,100,100,97,100,98,100,100,93,100,100,100,86,100,100,100],[100,83,100,100,100,100,100,86,100,97,100,93,100,92,100,100,85,100,100,100,70,100,100,100],[100,70,100,100,100,100,100,75,100,96,100,90,100,81,100,100,75,100,100,100,49,100,100,100],[100,52,100,100,100,100,100,58,100,91,100,85,100,63,100,100,57,100,100,100,26,100,100,100],[100,29,100,100,100,100,100,37,100,84,100,76,100,37,100,100,35,100,100,100,9,100,100,96],[100,12,100,100,100,100,100,18,100,76,100,66,100,14,100,100,15,100,100,100,0,100,100,89],[100,1,100,100,100,100,100,5,100,67,100,56,100,1,100,100,2,100,100,100,0,100,100,72],[100,0,100,100,100,100,100,0,100,60,100,44,100,0,100,100,0,100,100,100,0,100,100,43],[100,0,100,100,100,100,100,0,100,49,100,28,100,0,100,100,0,100,100,100,0,100,100,16],[100,0,100,100,100,100,100,0,100,38,100,16,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,100,100,0,100,24,100,6,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,100,100,0,100,12,100,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,100,100,0,100,3,100,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,100,100,0,100,0,100,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,100,100,0,100,0,99,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,98,100,0,100,0,94,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,96,100,0,100,0,88,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,100,100,100,92,100,0,100,0,77,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,99,100,100,88,100,0,100,0,54,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,94,98,100,78,100,0,100,0,18,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,90,93,100,63,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,86,84,100,41,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,74,62,100,12,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,49,25,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,16,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,100,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,99,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,96,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,93,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,89,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,78,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,54,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,13,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0],[100,0,0,0,100,0,100,0,100,0,0,0,100,0,100,100,0,100,100,100,0,0,100,0]],"l0":[23.76,23.75,23.73,23.68,23.56,23.36,22.95,22.24,21.25,20.21,19.35,18.61,17.97,17.46,17.06,16.74,16.51,16.36,16.25,16.16,16.07,15.94,15.63,15.22,14.91,14.48,13.84,13.07,12.48,12.24,12.16,12.13,12.11,12.1,12.09,12.09,12.08,12.07,12.07,12.06,12.06,12.05,12.05,12.04,12.04,12.03,12.03,12.02,12.02,12.01,12.0,11.97,11.89,11.57,11.17,11.07,11.05,11.04,11.04,11.04,11.04,11.03,11.03,11.03,11.03,11.03,11.03,11.03,11.03,11.02,11.02,11.02,11.02,11.02,11.02,11.02],"k":[0,4,6,8,12,14,15,17,18,19,22]},"mid":{"lam":0.06,"steps":750,"z":[[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],[98,95,100,100,100,96,100,96,100,100,100,97,100,95,100,98,96,100,100,100,95,99,100,96],[93,86,98,97,100,88,100,87,100,95,100,90,99,86,100,93,87,100,100,100,86,92,100,86],[87,71,93,90,100,74,100,72,100,88,97,80,99,70,98,86,72,100,100,100,70,81,100,71],[73,51,84,76,100,53,100,52,100,77,88,65,100,49,94,72,52,100,100,100,49,63,100,50],[53,28,67,54,100,30,100,29,100,58,71,43,100,26,87,51,29,100,100,100,26,40,100,27],[29,10,42,29,100,11,100,11,100,34,46,22,100,9,77,27,11,100,100,100,9,18,100,9],[9,0,18,9,100,0,100,0,100,14,21,6,100,0,59,8,0,100,100,100,0,3,100,0],[0,0,2,0,100,0,100,0,100,2,4,0,100,0,31,0,0,100,98,100,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,9,0,0,100,94,100,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,86,100,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,72,100,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,45,100,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,14,99,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,96,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,91,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,82,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,64,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,33,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,5,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,95,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,97,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,100,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,95,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,95,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,93,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,94,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,99,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,97,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,97,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,97,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,97,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,98,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,96,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,94,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,92,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,90,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,87,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,84,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,85,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,87,0,0,0,0,100,0,0,0,0,100,0]],"l0":[23.76,23.7,23.58,23.37,22.96,22.13,20.55,18.02,14.95,12.28,10.5,9.48,8.92,8.55,8.14,7.75,7.51,7.38,7.26,7.06,6.7,6.42,6.3,6.25,6.22,6.2,6.19,6.17,6.16,6.15,6.14,6.13,6.11,6.11,6.1,6.1,6.09,6.08,6.08,6.08,6.07,6.07,6.07,6.07,6.07,6.06,6.06,6.05,6.04,6.04,6.04,6.04,6.03,6.03,6.03,6.04,6.03,6.03,6.03,6.03,6.02,6.02,6.02,6.02,6.02,6.02,6.02,6.02,6.02,6.01,6.0,6.0,5.99,5.98,5.98,5.99],"k":[4,6,8,12,17,22]},"high":{"lam":0.2,"steps":750,"z":[[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],[95,95,96,95,100,95,100,95,100,97,96,95,98,95,96,95,95,100,98,100,95,95,100,95],[86,86,86,86,100,86,100,86,100,89,86,86,97,86,87,86,86,100,90,100,86,86,100,86],[71,70,71,71,100,70,100,70,100,76,71,72,95,70,72,71,70,100,77,100,70,71,100,70],[50,49,50,49,100,49,100,49,100,56,49,52,95,49,51,50,49,100,57,100,49,49,100,49],[27,26,27,26,100,26,100,26,100,33,26,29,93,26,28,27,26,100,34,100,26,26,100,26],[9,9,9,9,100,9,100,9,100,13,9,10,91,9,10,9,9,100,13,98,9,9,100,9],[0,0,0,0,100,0,100,0,100,1,0,0,88,0,0,0,0,100,1,94,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,85,0,0,0,0,100,0,87,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,82,0,0,0,0,100,0,85,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,78,0,0,0,0,100,0,79,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,74,0,0,0,0,100,0,70,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,66,0,0,0,0,100,0,51,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,59,0,0,0,0,100,0,25,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,54,0,0,0,0,100,0,5,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,52,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,47,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,43,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,37,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,26,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,15,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,6,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,100,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,99,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,88,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,69,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,44,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,22,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,3,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0],[0,0,0,0,100,0,100,0,100,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0]],"l0":[23.76,23.66,23.48,23.13,22.45,21.1,18.68,15.27,11.97,9.81,8.68,8.09,7.74,7.46,7.15,6.78,6.49,6.32,6.22,6.13,6.01,5.87,5.7,5.55,5.41,5.33,5.28,5.25,5.22,5.2,5.19,5.17,5.16,5.15,5.14,5.13,5.12,5.11,5.09,5.06,5.01,4.9,4.74,4.46,4.26,4.17,4.14,4.12,4.11,4.1,4.09,4.09,4.09,4.08,4.08,4.08,4.07,4.07,4.07,4.07,4.06,4.06,4.06,4.06,4.06,4.05,4.05,4.05,4.05,4.05,4.05,4.05,4.05,4.04,4.04,4.04],"k":[4,6,8,22]}}};
  var K = D.a.length, NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- toy model ---------------- */
  function sig(v) { return 1 / (1 + Math.exp(-v)); }
  function logit(z) {
    var s = D.B, k, r = D.R, c = D.C;
    for (k = 0; k < K; k++) s += D.w[k] * D.a[k] * z[k];
    s += r[2] * Math.tanh(3 * (D.a[r[0]] * z[r[0]] + D.a[r[1]] * z[r[1]]));   // redundant pair
    s += c[2] * (D.a[c[0]] * z[c[0]]) * (D.a[c[1]] * z[c[1]]);                // complementary pair
    return s;
  }
  function predict(z) { return sig(logit(z)); }
  function vec(v) { var z = []; for (var k = 0; k < K; k++) z.push(v); return z; }
  function setVec(idx) { var z = vec(0); idx.forEach(function (k) { z[k] = 1; }); return z; }
  function lerpVec(a, b, t) { return a.map(function (v, k) { return v + (b[k] - v) * t; }); }
  function clamp01(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function ease(t) { t = clamp01(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var ONES = vec(1), ZEROS = vec(0);
  var P_ORIG = sig(logit(ONES) + D.eps);   // original prediction (the SAE reconstruction is not exact)
  var P_NONE = predict(ZEROS);
  var byAct = D.a.map(function (v, k) { return k; }).sort(function (i, j) { return D.a[j] - D.a[i]; });
  function topSet(m) { return byAct.slice(0, m); }

  var runName = 'mid', run = D.runs[runName];
  function atStep(arr, s, scale) {
    var n = arr.length - 1, f = clamp01(s / run.steps) * n, i = Math.floor(f), t = f - i;
    if (i >= n) return arr[n];
    var A = arr[i], B = arr[i + 1];
    if (typeof A === 'number') return A + (B - A) * t;
    return A.map(function (v, k) { return (v + (B[k] - v) * t) / scale; });
  }
  function zAtStep(s) { var r = atStep(run.z, s, 100); return r === run.z[run.z.length - 1] ? r.map(function (v) { return v / 100; }) : r; }
  function l0AtStep(s) { return atStep(run.l0, s); }

  /* ---------------- timeline ---------------- */
  var PH = [
    { id: 'F', dur: 2300, chip: 'Original pass' },
    { id: 'E', dur: 2700, chip: 'Encode' },
    { id: 'R', dur: 2400, chip: 'Remove all' },
    { id: 'O', dur: 8200, chip: 'Optimise gates' },
    { id: 'K', dur: 2400, chip: 'Read out K*' },
    { id: 'C', dur: 4400, chip: 'vs. most active' }
  ];
  var HOLD = 1885;   // pause at the end of each step so the caption can be read (timeline ms, ~2.6 s at SPEED)
  var acc = 0;
  PH.forEach(function (p) { p.anim = p.dur; p.dur += HOLD; p.t0 = acc; acc += p.dur; });
  var END = acc - 1, OPT_A = 700, OPT_B = 7800;
  var SPEED = 1 / 1.4;   // playback speed: 1 = original pace, 1/1.4 = 1.4x slower

  function phaseAt(T) { for (var i = PH.length - 1; i >= 0; i--) if (T >= PH[i].t0) return i; return 0; }

  function stateAt(T) {
    T = Math.max(0, Math.min(T, END));
    var i = phaseAt(T), t = Math.min(T - PH[i].t0, PH[i].anim - 1), m = run.k.length;
    var zK = setVec(run.k), top = topSet(m), zTop = setVec(top);
    var st = {
      phase: i, pA: null, pB1: null, pB2: null, showY: i > 0 || t >= 1800,
      grow: i > 1 ? 1 : i === 1 ? ease((t - 450) / 650) : 0, z: ONES, yh: null,
      ghosts: [], fb: false, hl: null, set: null, step: null, l0: null, title: ''
    };
    st.gates = st.grow > 0;
    if (i >= 1) st.title = 'SAE features of this input <tspan class="d-faint">(toy dictionary of 24)</tspan>';
    if (i >= 3 || (i === 2 && t >= 2000)) st.ghosts.push({ p: P_NONE, label: 'no features' });

    if (i === 0) {
      if (t < 1800) st.pA = t / 1800;
    } else if (i === 1) {
      if (t < 550) st.pB1 = t / 550;
      if (t >= 1150 && t < 1950) st.pB2 = (t - 1150) / 800;
      if (t >= 1950) st.yh = predict(ONES);
    } else if (i === 2) {
      st.z = lerpVec(ONES, ZEROS, ease(t / 700));
      if (t >= 750 && t < 1550) st.pB2 = (t - 750) / 800;
      st.yh = lerp(predict(ONES), P_NONE, ease((t - 1550) / 450));
    } else if (i === 3) {
      if (t < OPT_A) {
        st.z = lerpVec(ZEROS, ONES, ease(t / OPT_A)); st.step = 0;
      } else {
        var s = clamp01((t - OPT_A) / (OPT_B - OPT_A)) * run.steps;
        st.step = s; st.z = zAtStep(s); st.l0 = l0AtStep(s); st.fb = t < OPT_B;
      }
      st.yh = predict(st.z);
      st.title = 'Gates under optimisation <tspan class="d-faint">(all start open)</tspan>';
    } else if (i === 4) {
      st.step = run.steps;
      st.z = lerpVec(zAtStep(run.steps), zK, ease(t / 450));
      if (t >= 500 && t < 1000) st.pB1 = (t - 500) / 500;
      if (t >= 1000 && t < 1800) st.pB2 = (t - 1000) / 800;
      st.yh = predict(st.z);
      if (t >= 450) { st.hl = 'k'; st.set = run.k; }
      st.title = kTitle(m);
    } else {
      st.step = run.steps;
      var back = t >= 3300, u = back ? 1 - ease((t - 3300) / 500) : ease(t / 450);
      st.z = lerpVec(zK, zTop, u);
      st.yh = predict(st.z);
      st.hl = back ? 'k' : 'top'; st.set = back ? run.k : top;
      st.title = back ? kTitle(m) : 'The ' + m + ' most active features <tspan class="d-faint">(same size as K*)</tspan>';
      if (t >= 800) st.ghosts.push({ p: predict(zTop), label: m + ' most active' });
    }
    return st;
  }
  function kTitle(m) {
    return 'Selected set <tspan font-style="italic">K</tspan><tspan dy="-6" font-size="10">*</tspan><tspan dy="6">: ' + m + ' of 24 features</tspan>';
  }

  var CAPTIONS = [
    '<b>Original pass.</b> The frozen model reads the input and predicts <i>y</i> from the layer-ℓ embedding <i>H</i>.',
    '<b>Encode.</b> The frozen SAE splits <i>H</i> into sparse features. With every gate open, decoding gives back almost the same prediction.',
    '<b>Remove every feature.</b> Close all gates, decode, and run the same frozen layers: the counterfactual prediction collapses.',
    '<b>Optimise the gates.</b> One differentiable gate per feature, all starting open. The fidelity term keeps the counterfactual on the original prediction; the ℓ<sub>0</sub> penalty closes every gate it can.',
    '<b>Read out <i>K</i><sup>*</sup>.</b> The open gates become a binary set. A plain forward pass with only these {m} features recovers the original prediction.',
    '<b>The most active features instead.</b> Kept in the same way, the {m} most active features do not recover the prediction. Activation is not dependence. <span class="demo-hint">Click any gate to test your own set.</span>'
  ];

  /* ---------------- build the SVG ---------------- */
  var svg = root.querySelector('.demo-stage svg');
  function el(name, attrs, parent, text) {
    if (typeof parent === 'string') { text = parent; parent = null; }
    var e = document.createElementNS(NS, name);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (text != null) e.textContent = text;
    (parent || svg).appendChild(e);
    return e;
  }
  var defs = el('defs', {});
  [['dm-ah', 'd-ah'], ['dm-ah-g', 'd-ah-g']].forEach(function (m) {
    var mk = el('marker', { id: m[0], viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 6.5, markerHeight: 6.5, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0,0 L10,5 L0,10 z', 'class': m[1] }, mk);
  });
  function arrow(d, cls) { return el('path', { d: d, 'class': cls || 'd-line', 'marker-end': 'url(#dm-ah)' }); }
  function block(x, y, w, h, label) {
    el('rect', { x: x, y: y, width: w, height: h, rx: 11, 'class': 'd-blk' });
    el('text', { x: x + w / 2, y: y + h / 2 + 5, 'class': 'd-blk-t' }).innerHTML = label;
    el('text', { x: x + w / 2, y: y - 8, 'class': 'd-tag' }, 'frozen');
  }
  function emb(x, y, label, lx, ly) {
    el('rect', { x: x, y: y, width: 30, height: 40, rx: 6, 'class': 'd-emb' });
    for (var r = 0; r < 4; r++) el('line', { x1: x + 6, x2: x + 24, y1: y + 8 + r * 8, y2: y + 8 + r * 8, 'class': 'd-emb-l' });
    el('text', { x: lx, y: ly, 'class': 'd-sym' }).innerHTML = label;
  }

  // lane labels + legend
  el('text', { x: 20, y: 22, 'class': 'd-lane' }, 'ORIGINAL PASS');
  el('text', { x: 20, y: 190, 'class': 'd-lane' }, 'COUNTERFACTUAL PASS');
  el('rect', { x: 22, y: 207, width: 9, height: 15, rx: 2, 'class': 'd-bar-bg' });
  el('text', { x: 40, y: 219, 'class': 'd-txt' }, 'feature activation');
  el('rect', { x: 22, y: 230, width: 9, height: 15, rx: 2, 'class': 'd-bar' });
  el('text', { x: 40, y: 242, 'class': 'd-txt' }, 'passed through its gate');
  el('circle', { cx: 26.5, cy: 261, r: 5, 'class': 'd-gate', 'fill-opacity': 1 });
  el('text', { x: 40, y: 265, 'class': 'd-txt' }, 'gate zₖ (click to toggle)');

  // lane A
  for (var q = 0; q < 5; q++) el('rect', { x: 22 + q * 15, y: 56, width: 11, height: 16, rx: 3, 'class': 'd-tok' });
  el('text', { x: 55, y: 92, 'class': 'd-txt d-mid' }, 'input');
  arrow('M100,64 H128');
  block(132, 42, 136, 44, 'Layers 1 … ℓ');
  arrow('M268,64 H299');
  emb(303, 44, '<tspan font-style="italic">H</tspan>', 318, 32);
  arrow('M333,64 H876');
  block(880, 42, 132, 44, 'Layers ℓ+1 … L');
  arrow('M1012,64 H1034');
  var nodeY = el('circle', { cx: 1055, cy: 64, r: 17, 'class': 'd-node' });
  var nodeYt = el('text', { x: 1055, y: 69.5, 'class': 'd-node-t' }, 'y');

  // lane B
  arrow('M318,84 V223 Q318,235 330,235 H348');
  el('polygon', { points: '352,221 392,189 392,281 352,249', 'class': 'd-sae' });
  el('text', { x: 374, y: 241, 'class': 'd-sae-t' }, 'φ');
  el('text', { x: 372, y: 300, 'class': 'd-txt d-mid' }, 'encoder');
  el('text', { x: 372, y: 180, 'class': 'd-tag' }, 'frozen');
  el('polygon', { points: '770,189 810,221 810,249 770,281', 'class': 'd-sae' });
  el('text', { x: 788, y: 241, 'class': 'd-sae-t' }, 'ψ');
  el('text', { x: 790, y: 300, 'class': 'd-txt d-mid' }, 'decoder');
  el('text', { x: 790, y: 180, 'class': 'd-tag' }, 'frozen');
  arrow('M810,235 H818');
  emb(822, 215, '<tspan font-style="italic">H̃</tspan>', 837, 205);
  arrow('M852,235 H876');
  block(880, 213, 132, 44, 'Layers ℓ+1 … L');
  arrow('M1012,235 H1034');
  var nodeH = el('circle', { cx: 1055, cy: 235, r: 17, 'class': 'd-node' });
  var nodeHt = el('text', { x: 1055, y: 240.5, 'class': 'd-node-t' }, 'ŷ');

  // comparator + feedback
  el('path', { d: 'M1055,81 V136', 'class': 'd-line' });
  el('path', { d: 'M1055,218 V164', 'class': 'd-line' });
  var cmp = el('circle', { cx: 1055, cy: 150, r: 13, 'class': 'd-cmp' });
  el('text', { x: 1055, y: 155, 'class': 'd-cmp-t' }, '?');
  el('text', { x: 1034, y: 154.5, 'class': 'd-txt d-end' }, 'match');
  var fb = el('path', { d: 'M1068,150 H1088 V326 H584 V301', 'class': 'd-fb', 'marker-end': 'url(#dm-ah-g)' });
  var fbT = el('text', { x: 836, y: 346, 'class': 'd-fb-t' }, 'gradient updates the gate logits (the only trained parameters)');

  // feature bank
  var X0 = 417, DX = 14.5, BASE = 272, HMAX = 84, GY = 290;
  var bankTitle = el('text', { x: 584, y: 176, 'class': 'd-ttl' });
  el('line', { x1: 408, x2: 760, y1: BASE + 0.5, y2: BASE + 0.5, 'class': 'd-base' });
  var cols = [];
  for (var k = 0; k < K; k++) {
    var cx = X0 + k * DX;
    var g = el('g', { 'class': 'd-col', tabindex: 0, role: 'button', 'aria-label': 'Gate of feature ' + (k + 1) });
    el('rect', { x: cx - DX / 2, y: 182, width: DX, height: 118, 'class': 'd-hit' }, g);
    var bg = el('rect', { x: cx - 4.5, width: 9, rx: 2, y: BASE, height: 0, 'class': 'd-bar-bg' }, g);
    var fg = el('rect', { x: cx - 4.5, width: 9, rx: 2, y: BASE, height: 0, 'class': 'd-bar' }, g);
    var gt = el('circle', { cx: cx, cy: GY, r: 4.6, 'class': 'd-gate' }, g);
    cols.push({ g: g, bg: bg, fg: fg, gt: gt, k: k });
  }

  // pulses
  function hidden(d) { return el('path', { d: d, fill: 'none', stroke: 'none' }); }
  var pathA = hidden('M100,64 H1034'), pathB1 = hidden('M318,84 V223 Q318,235 330,235 H350'), pathB2 = hidden('M810,235 H1034');
  var pulseA = el('circle', { r: 5.5, 'class': 'd-pulse d-pulse-a' });
  var pulseB1 = el('circle', { r: 5.5, 'class': 'd-pulse' });
  var pulseB2 = el('circle', { r: 5.5, 'class': 'd-pulse' });

  // gauge
  var GX0 = 130, GX1 = 1010, GYA = 422;
  function gx(p) { return GX0 + p * (GX1 - GX0); }
  el('text', { x: 20, y: GYA + 4, 'class': 'd-lane' }, 'PREDICTION');
  el('line', { x1: GX0, x2: GX1, y1: GYA, y2: GYA, 'class': 'd-axis' });
  [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
    el('line', { x1: gx(v), x2: gx(v), y1: GYA - 3, y2: GYA + 4, 'class': 'd-axis' });
    el('text', { x: gx(v), y: GYA + 19, 'class': 'd-tick' }, String(v));
  });
  var ghosts = [0, 1].map(function () {
    var c = el('circle', { cy: GYA, r: 5.5, 'class': 'd-ghost' });
    var t = el('text', { 'class': 'd-ghost-t' });
    return { c: c, t: t };
  });
  var mkY = el('path', { 'class': 'd-mk-y' });
  var mkYt = el('text', { y: GYA - 22, 'class': 'd-mk-yt' });
  var mkH = el('circle', { cy: GYA, r: 7, 'class': 'd-mk-h' });
  var mkHt = el('text', { y: GYA + 40, 'class': 'd-mk-ht' });
  function anchor(p) { return p > 0.88 ? 'end' : p < 0.1 ? 'start' : 'middle'; }

  /* ---------------- HTML controls ---------------- */
  var cap = root.querySelector('#dm-cap');
  var btnPlay = root.querySelector('#dm-play'), btnReplay = root.querySelector('#dm-replay');
  var scrub = root.querySelector('#dm-step'), scrubOut = root.querySelector('#dm-step-v');
  var outOpen = root.querySelector('#dm-open'), outY = root.querySelector('#dm-y'), outH = root.querySelector('#dm-yh');
  var chipBox = root.querySelector('#dm-chips');
  var lamBtns = Array.prototype.slice.call(root.querySelectorAll('#dm-lam button'));
  var spark = root.querySelector('#dm-spark');

  var chips = PH.map(function (p, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<span class="n">' + (i + 1) + '</span><span>' + p.chip.replace('K*', '<i>K</i><sup>*</sup>') + '</span>';
    b.addEventListener('click', function () { manual = null; T = p.t0; setPlaying(true); });
    chipBox.appendChild(b);
    return b;
  });

  var sparkLine = document.createElementNS(NS, 'polyline'); sparkLine.setAttribute('class', 'sp-line');
  var sparkHead = document.createElementNS(NS, 'line'); sparkHead.setAttribute('class', 'sp-head');
  var sparkDot = document.createElementNS(NS, 'circle'); sparkDot.setAttribute('class', 'sp-dot'); sparkDot.setAttribute('r', 2.6);
  spark.appendChild(sparkLine); spark.appendChild(sparkHead); spark.appendChild(sparkDot);
  function spY(v) { return 36 - (v / 24) * 32; }
  function drawSpark() {
    var n = run.l0.length - 1;
    sparkLine.setAttribute('points', run.l0.map(function (v, i) { return (2 + i / n * 156).toFixed(1) + ',' + spY(v).toFixed(1); }).join(' '));
  }
  drawSpark();

  /* ---------------- render ---------------- */
  var T = 0, playing = false, last = null, visible = false, manual = null, lastCap = null, lastTitle = null;

  function manualState() {
    var st = stateAt(END);
    var idx = []; manual.forEach(function (v, k) { if (v) idx.push(k); });
    st.z = manual.slice(); st.yh = predict(manual); st.hl = 'man'; st.set = idx; st.step = null; st.fb = false;
    st.title = 'Your set: ' + idx.length + ' of 24 features';
    st.caption = '<b>Your set.</b> ' + idx.length + ' feature' + (idx.length === 1 ? '' : 's') +
      ' give a counterfactual prediction of <b>' + st.yh.toFixed(2) + '</b> (original ' + P_ORIG.toFixed(2) +
      '). <span class="demo-hint">Press play to run SLI again.</span>';
    return st;
  }

  var stage = root.querySelector('.demo-stage'), lastPan = null;
  var PAN = [520, 560, 700, 584, 900, 584];   // viewBox x to centre on, per phase
  function pan(phase) {
    if (phase === lastPan) return;
    lastPan = phase;
    if (stage.scrollWidth <= stage.clientWidth + 4) return;
    var x = PAN[phase] / 1100 * stage.scrollWidth - stage.clientWidth / 2;
    stage.scrollTo({ left: Math.max(0, x), behavior: reduce ? 'auto' : 'smooth' });
  }

  function placePulse(c, path, f) {
    if (f == null) { c.style.display = 'none'; return; }
    var pt = path.getPointAtLength(path.getTotalLength() * clamp01(f));
    c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.style.display = '';
  }

  function render() {
    var st = manual ? manualState() : stateAt(T);
    var inSet = {};
    (st.set || []).forEach(function (k) { inSet[k] = true; });
    cols.forEach(function (c) {
      var k = c.k, h = HMAX * D.a[k] * st.grow, z = clamp01(st.z[k]);
      c.bg.setAttribute('y', BASE - h); c.bg.setAttribute('height', h);
      c.fg.setAttribute('y', BASE - h * z); c.fg.setAttribute('height', h * z);
      c.gt.setAttribute('fill-opacity', z.toFixed(3));
      c.gt.style.display = st.gates ? '' : 'none';
      c.g.classList.toggle('dim', (st.hl === 'k' || st.hl === 'man') && !inSet[k]);
      c.g.classList.toggle('top', st.hl === 'top' && !!inSet[k]);
      c.g.classList.toggle('sel', (st.hl === 'k' || st.hl === 'man') && !!inSet[k]);
    });
    placePulse(pulseA, pathA, st.pA);
    placePulse(pulseB1, pathB1, st.pB1);
    placePulse(pulseB2, pathB2, st.pB2);
    nodeY.classList.toggle('lit-y', st.showY); nodeYt.classList.toggle('lit', st.showY);
    nodeH.classList.toggle('lit-h', st.yh != null); nodeHt.classList.toggle('lit', st.yh != null);
    cmp.classList.toggle('on', st.fb);
    fb.classList.toggle('on', st.fb); fbT.classList.toggle('on', st.fb);

    if (!manual) pan(st.phase);
    if (st.title !== lastTitle) { bankTitle.innerHTML = st.title; lastTitle = st.title; }

    // gauge
    var x = gx(P_ORIG);
    mkY.setAttribute('d', 'M' + (x - 6.5) + ',' + (GYA - 15) + ' h13 l-6.5,10 z');
    mkY.style.display = mkYt.style.display = st.showY ? '' : 'none';
    mkYt.setAttribute('x', x); mkYt.setAttribute('text-anchor', anchor(P_ORIG));
    mkYt.textContent = 'original ' + P_ORIG.toFixed(2);
    if (st.yh != null) {
      mkH.setAttribute('cx', gx(st.yh)); mkHt.setAttribute('x', gx(st.yh));
      mkHt.setAttribute('text-anchor', anchor(st.yh));
      mkHt.textContent = 'counterfactual ' + st.yh.toFixed(2);
      mkH.style.display = mkHt.style.display = '';
    } else { mkH.style.display = mkHt.style.display = 'none'; }
    ghosts.forEach(function (gh, i) {
      var g = st.ghosts[i];
      if (!g) { gh.c.style.display = gh.t.style.display = 'none'; return; }
      var stack = i === 1 && st.ghosts[0] && Math.abs(st.ghosts[0].p - g.p) < 0.12;
      gh.c.setAttribute('cx', gx(g.p)); gh.t.setAttribute('x', gx(g.p));
      gh.t.setAttribute('y', GYA - (stack ? 38 : 22)); gh.t.setAttribute('text-anchor', anchor(g.p));
      gh.t.textContent = g.label + ' ' + g.p.toFixed(2);
      gh.c.style.display = gh.t.style.display = '';
    });

    // caption + readouts
    var c = st.caption || CAPTIONS[st.phase].replace(/\{m\}/g, run.k.length);
    if (c !== lastCap) {
      cap.innerHTML = '<span class="cap-n' + (manual ? ' cap-you' : '') + '">' + (manual ? 'you' : st.phase + 1) +
        '</span><span class="cap-body">' + c + '</span>';
      lastCap = c;
      cap.classList.remove('cap-in'); void cap.offsetWidth; cap.classList.add('cap-in');   // restart the entry animation
    }
    chips.forEach(function (b, i) { b.classList.toggle('on', !manual && i === st.phase); });
    var open;
    if (st.l0 != null) open = st.l0.toFixed(1);
    else if (st.gates) open = String(st.z.filter(function (v) { return v > 0.5; }).length);
    else open = '–';
    outOpen.textContent = open;
    outY.textContent = st.showY ? P_ORIG.toFixed(2) : '–';
    outH.textContent = st.yh != null ? st.yh.toFixed(2) : '–';
    var stepV = st.step == null ? null : Math.round(st.step);
    if (document.activeElement !== scrub) scrub.value = stepV == null ? 0 : stepV;
    scrubOut.textContent = stepV == null ? '–' : stepV;
    scrub.style.setProperty('--p', (100 * (+scrub.value) / run.steps) + '%');
    var sx = 2 + clamp01((st.step || 0) / run.steps) * 156;
    var showHead = st.step != null;
    sparkHead.setAttribute('x1', sx); sparkHead.setAttribute('x2', sx); sparkHead.setAttribute('y1', 2); sparkHead.setAttribute('y2', 38);
    sparkDot.setAttribute('cx', sx); sparkDot.setAttribute('cy', spY(st.step != null ? l0AtStep(st.step) : 24));
    sparkHead.style.display = sparkDot.style.display = showHead ? '' : 'none';
  }

  /* ---------------- playback ---------------- */
  var ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z" fill="currentColor"/></svg>';
  function setPlaying(p) {
    var was = playing;
    playing = p;
    btnPlay.innerHTML = p ? ICON_PAUSE : ICON_PLAY;
    btnPlay.setAttribute('aria-label', p ? 'Pause' : 'Play');
    root.classList.toggle('is-playing', p);
    if (p) {
      manual = null;
      if (T >= END) T = 0;
      if (!was) { last = null; requestAnimationFrame(frame); }
    }
    render();
  }
  function frame(ts) {
    if (!playing) return;
    if (last != null && visible) T += Math.min(ts - last, 64) * SPEED;
    last = ts;
    if (T >= END) { T = END; playing = false; setPlaying(false); return; }
    render();
    requestAnimationFrame(frame);
  }

  btnPlay.addEventListener('click', function () { setPlaying(!playing); });
  btnReplay.addEventListener('click', function () { manual = null; T = 0; setPlaying(true); });
  scrub.addEventListener('input', function () {
    manual = null; if (playing) setPlaying(false);
    T = PH[3].t0 + OPT_A + (+scrub.value / run.steps) * (OPT_B - OPT_A) - 1;
    if (+scrub.value >= run.steps) T = PH[3].t0 + OPT_B;
    render();
  });
  lamBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      runName = b.getAttribute('data-run'); run = D.runs[runName];
      lamBtns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      drawSpark();
      manual = null;
      if (reduce) { T = END; setPlaying(false); } else { T = PH[3].t0; setPlaying(true); }
    });
  });
  cols.forEach(function (c) {
    function toggle() {
      var st = manual ? null : stateAt(T);
      if (!manual) manual = st.z.map(function (v) { return v > 0.5 ? 1 : 0; });
      manual[c.k] = manual[c.k] ? 0 : 1;
      if (playing) { playing = false; btnPlay.innerHTML = ICON_PLAY; btnPlay.setAttribute('aria-label', 'Play'); root.classList.remove('is-playing'); }
      if (T < PH[2].t0) T = END;   // make sure the bars are visible
      render();
    }
    c.g.addEventListener('click', toggle);
    c.g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  // start when scrolled into view (final state straight away with reduced motion)
  if (reduce || !('IntersectionObserver' in window)) {
    visible = true; T = END; setPlaying(false);
  } else {
    var started = false;
    setPlaying(false);
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        visible = en.isIntersecting;
        if (visible && !started) { started = true; T = 0; setPlaying(true); }
      });
    }, { threshold: 0.35 }).observe(root);
  }
})();
