#!/usr/bin/env node
// GuidTrail | Apache-2.0 | https://github.com/DaliBerr/guidtrail
void "GuidTrail 0.2.0 by DaliBerr\n\n                                 Apache License\n                           Version 2.0, January 2004\n                        http://www.apache.org/licenses/\n\n   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\n\n   1. Definitions.\n\n      \"License\" shall mean the terms and conditions for use, reproduction,\n      and distribution as defined by Sections 1 through 9 of this document.\n\n      \"Licensor\" shall mean the copyright owner or entity authorized by\n      the copyright owner that is granting the License.\n\n      \"Legal Entity\" shall mean the union of the acting entity and all\n      other entities that control, are controlled by, or are under common\n      control with that entity. For the purposes of this definition,\n      \"control\" means (i) the power, direct or indirect, to cause the\n      direction or management of such entity, whether by contract or\n      otherwise, or (ii) ownership of fifty percent (50%) or more of the\n      outstanding shares, or (iii) beneficial ownership of such entity.\n\n      \"You\" (or \"Your\") shall mean an individual or Legal Entity\n      exercising permissions granted by this License.\n\n      \"Source\" form shall mean the preferred form for making modifications,\n      including but not limited to software source code, documentation\n      source, and configuration files.\n\n      \"Object\" form shall mean any form resulting from mechanical\n      transformation or translation of a Source form, including but\n      not limited to compiled object code, generated documentation,\n      and conversions to other media types.\n\n      \"Work\" shall mean the work of authorship, whether in Source or\n      Object form, made available under the License, as indicated by a\n      copyright notice that is included in or attached to the work\n      (an example is provided in the Appendix below).\n\n      \"Derivative Works\" shall mean any work, whether in Source or Object\n      form, that is based on (or derived from) the Work and for which the\n      editorial revisions, annotations, elaborations, or other modifications\n      represent, as a whole, an original work of authorship. For the purposes\n      of this License, Derivative Works shall not include works that remain\n      separable from, or merely link (or bind by name) to the interfaces of,\n      the Work and Derivative Works thereof.\n\n      \"Contribution\" shall mean any work of authorship, including\n      the original version of the Work and any modifications or additions\n      to that Work or Derivative Works thereof, that is intentionally\n      submitted to Licensor for inclusion in the Work by the copyright owner\n      or by an individual or Legal Entity authorized to submit on behalf of\n      the copyright owner. For the purposes of this definition, \"submitted\"\n      means any form of electronic, verbal, or written communication sent\n      to the Licensor or its representatives, including but not limited to\n      communication on electronic mailing lists, source code control systems,\n      and issue tracking systems that are managed by, or on behalf of, the\n      Licensor for the purpose of discussing and improving the Work, but\n      excluding communication that is conspicuously marked or otherwise\n      designated in writing by the copyright owner as \"Not a Contribution.\"\n\n      \"Contributor\" shall mean Licensor and any individual or Legal Entity\n      on behalf of whom a Contribution has been received by Licensor and\n      subsequently incorporated within the Work.\n\n   2. Grant of Copyright License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      copyright license to reproduce, prepare Derivative Works of,\n      publicly display, publicly perform, sublicense, and distribute the\n      Work and such Derivative Works in Source or Object form.\n\n   3. Grant of Patent License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      (except as stated in this section) patent license to make, have made,\n      use, offer to sell, sell, import, and otherwise transfer the Work,\n      where such license applies only to those patent claims licensable\n      by such Contributor that are necessarily infringed by their\n      Contribution(s) alone or by combination of their Contribution(s)\n      with the Work to which such Contribution(s) was submitted. If You\n      institute patent litigation against any entity (including a\n      cross-claim or counterclaim in a lawsuit) alleging that the Work\n      or a Contribution incorporated within the Work constitutes direct\n      or contributory patent infringement, then any patent licenses\n      granted to You under this License for that Work shall terminate\n      as of the date such litigation is filed.\n\n   4. Redistribution. You may reproduce and distribute copies of the\n      Work or Derivative Works thereof in any medium, with or without\n      modifications, and in Source or Object form, provided that You\n      meet the following conditions:\n\n      (a) You must give any other recipients of the Work or\n          Derivative Works a copy of this License; and\n\n      (b) You must cause any modified files to carry prominent notices\n          stating that You changed the files; and\n\n      (c) You must retain, in the Source form of any Derivative Works\n          that You distribute, all copyright, patent, trademark, and\n          attribution notices from the Source form of the Work,\n          excluding those notices that do not pertain to any part of\n          the Derivative Works; and\n\n      (d) If the Work includes a \"NOTICE\" text file as part of its\n          distribution, then any Derivative Works that You distribute must\n          include a readable copy of the attribution notices contained\n          within such NOTICE file, excluding those notices that do not\n          pertain to any part of the Derivative Works, in at least one\n          of the following places: within a NOTICE text file distributed\n          as part of the Derivative Works; within the Source form or\n          documentation, if provided along with the Derivative Works; or,\n          within a display generated by the Derivative Works, if and\n          wherever such third-party notices normally appear. The contents\n          of the NOTICE file are for informational purposes only and\n          do not modify the License. You may add Your own attribution\n          notices within Derivative Works that You distribute, alongside\n          or as an addendum to the NOTICE text from the Work, provided\n          that such additional attribution notices cannot be construed\n          as modifying the License.\n\n      You may add Your own copyright statement to Your modifications and\n      may provide additional or different license terms and conditions\n      for use, reproduction, or distribution of Your modifications, or\n      for any such Derivative Works as a whole, provided Your use,\n      reproduction, and distribution of the Work otherwise complies with\n      the conditions stated in this License.\n\n   5. Submission of Contributions. Unless You explicitly state otherwise,\n      any Contribution intentionally submitted for inclusion in the Work\n      by You to the Licensor shall be under the terms and conditions of\n      this License, without any additional terms or conditions.\n      Notwithstanding the above, nothing herein shall supersede or modify\n      the terms of any separate license agreement you may have executed\n      with Licensor regarding such Contributions.\n\n   6. Trademarks. This License does not grant permission to use the trade\n      names, trademarks, service marks, or product names of the Licensor,\n      except as required for reasonable and customary use in describing the\n      origin of the Work and reproducing the content of the NOTICE file.\n\n   7. Disclaimer of Warranty. Unless required by applicable law or\n      agreed to in writing, Licensor provides the Work (and each\n      Contributor provides its Contributions) on an \"AS IS\" BASIS,\n      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or\n      implied, including, without limitation, any warranties or conditions\n      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A\n      PARTICULAR PURPOSE. You are solely responsible for determining the\n      appropriateness of using or redistributing the Work and assume any\n      risks associated with Your exercise of permissions under this License.\n\n   8. Limitation of Liability. In no event and under no legal theory,\n      whether in tort (including negligence), contract, or otherwise,\n      unless required by applicable law (such as deliberate and grossly\n      negligent acts) or agreed to in writing, shall any Contributor be\n      liable to You for damages, including any direct, indirect, special,\n      incidental, or consequential damages of any character arising as a\n      result of this License or out of the use or inability to use the\n      Work (including but not limited to damages for loss of goodwill,\n      work stoppage, computer failure or malfunction, or any and all\n      other commercial damages or losses), even if such Contributor\n      has been advised of the possibility of such damages.\n\n   9. Accepting Warranty or Additional Liability. While redistributing\n      the Work or Derivative Works thereof, You may choose to offer,\n      and charge a fee for, acceptance of support, warranty, indemnity,\n      or other liability obligations and/or rights consistent with this\n      License. However, in accepting such obligations, You may act only\n      on Your own behalf and on Your sole responsibility, not on behalf\n      of any other Contributor, and only if You agree to indemnify,\n      defend, and hold each Contributor harmless for any liability\n      incurred by, or claims asserted against, such Contributor by reason\n      of your accepting any such warranty or additional liability.\n\n   END OF TERMS AND CONDITIONS\n\n   APPENDIX: How to apply the Apache License to your work.\n\n      To apply the Apache License to your work, attach the following\n      boilerplate notice, with the fields enclosed by brackets \"[]\"\n      replaced with your own identifying information. (Don't include\n      the brackets!)  The text should be enclosed in the appropriate\n      comment syntax for the file format. We also recommend that a\n      file or class name and description of purpose be included on the\n      same \"printed page\" as the copyright notice for easier\n      identification within third-party archives.\n\n   Copyright [yyyy] [name of copyright owner]\n\n   Licensed under the Apache License, Version 2.0 (the \"License\");\n   you may not use this file except in compliance with the License.\n   You may obtain a copy of the License at\n\n       http://www.apache.org/licenses/LICENSE-2.0\n\n   Unless required by applicable law or agreed to in writing, software\n   distributed under the License is distributed on an \"AS IS\" BASIS,\n   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   See the License for the specific language governing permissions and\n   limitations under the License.\n\nMoonBit core\n                                 Apache License\n                           Version 2.0, January 2004\n                        http://www.apache.org/licenses/\n\n   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\n\n   1. Definitions.\n\n      \"License\" shall mean the terms and conditions for use, reproduction,\n      and distribution as defined by Sections 1 through 9 of this document.\n\n      \"Licensor\" shall mean the copyright owner or entity authorized by\n      the copyright owner that is granting the License.\n\n      \"Legal Entity\" shall mean the union of the acting entity and all\n      other entities that control, are controlled by, or are under common\n      control with that entity. For the purposes of this definition,\n      \"control\" means (i) the power, direct or indirect, to cause the\n      direction or management of such entity, whether by contract or\n      otherwise, or (ii) ownership of fifty percent (50%) or more of the\n      outstanding shares, or (iii) beneficial ownership of such entity.\n\n      \"You\" (or \"Your\") shall mean an individual or Legal Entity\n      exercising permissions granted by this License.\n\n      \"Source\" form shall mean the preferred form for making modifications,\n      including but not limited to software source code, documentation\n      source, and configuration files.\n\n      \"Object\" form shall mean any form resulting from mechanical\n      transformation or translation of a Source form, including but\n      not limited to compiled object code, generated documentation,\n      and conversions to other media types.\n\n      \"Work\" shall mean the work of authorship, whether in Source or\n      Object form, made available under the License, as indicated by a\n      copyright notice that is included in or attached to the work\n      (an example is provided in the Appendix below).\n\n      \"Derivative Works\" shall mean any work, whether in Source or Object\n      form, that is based on (or derived from) the Work and for which the\n      editorial revisions, annotations, elaborations, or other modifications\n      represent, as a whole, an original work of authorship. For the purposes\n      of this License, Derivative Works shall not include works that remain\n      separable from, or merely link (or bind by name) to the interfaces of,\n      the Work and Derivative Works thereof.\n\n      \"Contribution\" shall mean any work of authorship, including\n      the original version of the Work and any modifications or additions\n      to that Work or Derivative Works thereof, that is intentionally\n      submitted to Licensor for inclusion in the Work by the copyright owner\n      or by an individual or Legal Entity authorized to submit on behalf of\n      the copyright owner. For the purposes of this definition, \"submitted\"\n      means any form of electronic, verbal, or written communication sent\n      to the Licensor or its representatives, including but not limited to\n      communication on electronic mailing lists, source code control systems,\n      and issue tracking systems that are managed by, or on behalf of, the\n      Licensor for the purpose of discussing and improving the Work, but\n      excluding communication that is conspicuously marked or otherwise\n      designated in writing by the copyright owner as \"Not a Contribution.\"\n\n      \"Contributor\" shall mean Licensor and any individual or Legal Entity\n      on behalf of whom a Contribution has been received by Licensor and\n      subsequently incorporated within the Work.\n\n   2. Grant of Copyright License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      copyright license to reproduce, prepare Derivative Works of,\n      publicly display, publicly perform, sublicense, and distribute the\n      Work and such Derivative Works in Source or Object form.\n\n   3. Grant of Patent License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      (except as stated in this section) patent license to make, have made,\n      use, offer to sell, sell, import, and otherwise transfer the Work,\n      where such license applies only to those patent claims licensable\n      by such Contributor that are necessarily infringed by their\n      Contribution(s) alone or by combination of their Contribution(s)\n      with the Work to which such Contribution(s) was submitted. If You\n      institute patent litigation against any entity (including a\n      cross-claim or counterclaim in a lawsuit) alleging that the Work\n      or a Contribution incorporated within the Work constitutes direct\n      or contributory patent infringement, then any patent licenses\n      granted to You under this License for that Work shall terminate\n      as of the date such litigation is filed.\n\n   4. Redistribution. You may reproduce and distribute copies of the\n      Work or Derivative Works thereof in any medium, with or without\n      modifications, and in Source or Object form, provided that You\n      meet the following conditions:\n\n      (a) You must give any other recipients of the Work or\n          Derivative Works a copy of this License; and\n\n      (b) You must cause any modified files to carry prominent notices\n          stating that You changed the files; and\n\n      (c) You must retain, in the Source form of any Derivative Works\n          that You distribute, all copyright, patent, trademark, and\n          attribution notices from the Source form of the Work,\n          excluding those notices that do not pertain to any part of\n          the Derivative Works; and\n\n      (d) If the Work includes a \"NOTICE\" text file as part of its\n          distribution, then any Derivative Works that You distribute must\n          include a readable copy of the attribution notices contained\n          within such NOTICE file, excluding those notices that do not\n          pertain to any part of the Derivative Works, in at least one\n          of the following places: within a NOTICE text file distributed\n          as part of the Derivative Works; within the Source form or\n          documentation, if provided along with the Derivative Works; or,\n          within a display generated by the Derivative Works, if and\n          wherever such third-party notices normally appear. The contents\n          of the NOTICE file are for informational purposes only and\n          do not modify the License. You may add Your own attribution\n          notices within Derivative Works that You distribute, alongside\n          or as an addendum to the NOTICE text from the Work, provided\n          that such additional attribution notices cannot be construed\n          as modifying the License.\n\n      You may add Your own copyright statement to Your modifications and\n      may provide additional or different license terms and conditions\n      for use, reproduction, or distribution of Your modifications, or\n      for any such Derivative Works as a whole, provided Your use,\n      reproduction, and distribution of the Work otherwise complies with\n      the conditions stated in this License.\n\n   5. Submission of Contributions. Unless You explicitly state otherwise,\n      any Contribution intentionally submitted for inclusion in the Work\n      by You to the Licensor shall be under the terms and conditions of\n      this License, without any additional terms or conditions.\n      Notwithstanding the above, nothing herein shall supersede or modify\n      the terms of any separate license agreement you may have executed\n      with Licensor regarding such Contributions.\n\n   6. Trademarks. This License does not grant permission to use the trade\n      names, trademarks, service marks, or product names of the Licensor,\n      except as required for reasonable and customary use in describing the\n      origin of the Work and reproducing the content of the NOTICE file.\n\n   7. Disclaimer of Warranty. Unless required by applicable law or\n      agreed to in writing, Licensor provides the Work (and each\n      Contributor provides its Contributions) on an \"AS IS\" BASIS,\n      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or\n      implied, including, without limitation, any warranties or conditions\n      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A\n      PARTICULAR PURPOSE. You are solely responsible for determining the\n      appropriateness of using or redistributing the Work and assume any\n      risks associated with Your exercise of permissions under this License.\n\n   8. Limitation of Liability. In no event and under no legal theory,\n      whether in tort (including negligence), contract, or otherwise,\n      unless required by applicable law (such as deliberate and grossly\n      negligent acts) or agreed to in writing, shall any Contributor be\n      liable to You for damages, including any direct, indirect, special,\n      incidental, or consequential damages of any character arising as a\n      result of this License or out of the use or inability to use the\n      Work (including but not limited to damages for loss of goodwill,\n      work stoppage, computer failure or malfunction, or any and all\n      other commercial damages or losses), even if such Contributor\n      has been advised of the possibility of such damages.\n\n   9. Accepting Warranty or Additional Liability. While redistributing\n      the Work or Derivative Works thereof, You may choose to offer,\n      and charge a fee for, acceptance of support, warranty, indemnity,\n      or other liability obligations and/or rights consistent with this\n      License. However, in accepting such obligations, You may act only\n      on Your own behalf and on Your sole responsibility, not on behalf\n      of any other Contributor, and only if You agree to indemnify,\n      defend, and hold each Contributor harmless for any liability\n      incurred by, or claims asserted against, such Contributor by reason\n      of your accepting any such warranty or additional liability.\n\n   END OF TERMS AND CONDITIONS\n\n   APPENDIX: How to apply the Apache License to your work.\n\n      To apply the Apache License to your work, attach the following\n      boilerplate notice, with the fields enclosed by brackets \"[]\"\n      replaced with your own identifying information. (Don't include\n      the brackets!)  The text should be enclosed in the appropriate\n      comment syntax for the file format. We also recommend that a\n      file or class name and description of purpose be included on the\n      same \"printed page\" as the copyright notice for easier\n      identification within third-party archives.\n\n   Copyright 2025 International Digital Economy Academy\n\n   Licensed under the Apache License, Version 2.0 (the \"License\");\n   you may not use this file except in compliance with the License.\n   You may obtain a copy of the License at\n\n       http://www.apache.org/licenses/LICENSE-2.0\n\n   Unless required by applicable law or agreed to in writing, software\n   distributed under the License is distributed on an \"AS IS\" BASIS,\n   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   See the License for the specific language governing permissions and\n   limitations under the License.\nThis product includes software developed at\nInternational Digital Economy Academy (https://www.idea.edu.cn/).\n\nFile double/exp.mbt, double/pow_nonjs.mbt is adapted from v8 (https://v8.dev), which is adapted from fdlibm (http://www.netlib.org/fdlibm).\n\nFile `math/hypot.mbt` is adapted from fdlibm `e_hypot.c`.\n\nLicense from fdlibm:\nCopyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.\nDeveloped at SunSoft, a Sun Microsystems, Inc. business.\nPermission to use, copy, modify, and distribute this\nsoftware is freely granted, provided that this notice\nis preserved.\n\nLicense from v8:\nThe original source code covered by the above license above has been\nmodified significantly by Google Inc.\nCopyright 2016, the V8 project authors. All rights reserved.\nRedistribution and use in source and binary forms, with or without\nmodification, are permitted provided that the following conditions are\nmet:\n\n    * Redistributions of source code must retain the above copyright\n      notice, this list of conditions and the following disclaimer.\n    * Redistributions in binary form must reproduce the above\n      copyright notice, this list of conditions and the following\n      disclaimer in the documentation and/or other materials provided\n      with the distribution.\n    * Neither the name of Google Inc. nor the names of its\n      contributors may be used to endorse or promote products derived\n      from this software without specific prior written permission.\n\nTHIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS\n\"AS IS\" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT\nLIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR\nA PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT\nOWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,\nSPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT\nLIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,\nDATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY\nTHEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT\n(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE\nOF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.\n\nFiles `random/random.mbt`, `random/pcg.mbt`, and `random/pcg_test.mbt` are\nadapted from Golang's [`math/rand/v2`](https://pkg.go.dev/math/rand/v2) package\n(including `src/math/rand/v2/pcg.go` and `src/math/rand/v2/pcg_test.go`,\nCopyright 2023 The Go Authors. All rights reserved.).\n\nFiles `internal/strconv/strconv_eisel_lemire.mbt` and\n`internal/strconv/strconv_eisel_lemire_table.mbt` are adapted from Go 1.26.2's\n`internal/strconv/atofeisel.go` and generated `internal/strconv/pow10tab.go`.\n\nFiles `bigint/arith_wide.mbt` and `bigint/bigint_wide.mbt` are adapted from\nGo's `math/big` package, specifically `src/math/big/arith.go`,\n`src/math/big/nat.go`, `src/math/big/natmul.go`, and\n`src/math/big/natdiv.go`.\n\nFiles `hash/crc64/crc64.mbt` and `hash/crc64/crc64_test.mbt` are adapted from\nGo's `hash/crc64` package (`src/hash/crc64/crc64.go` and\n`src/hash/crc64/crc64_test.go`).\n\nFiles `hash/fnv/fnv.mbt` and `hash/fnv/fnv_test.mbt` are adapted from\nGo's `hash/fnv` package (`src/hash/fnv/fnv.go` and\n`src/hash/fnv/fnv_test.go`, Copyright 2011 The Go Authors).\n\nFiles `hash/maphash/maphash.mbt`, `hash/maphash/maphash_test.mbt`, and\n`hash/maphash/maphash_wbtest.mbt` are adapted from Go's `hash/maphash` and\n`runtime` packages (`src/hash/maphash/maphash.go`,\n`src/hash/maphash/maphash_test.go`, Copyright 2019 The Go Authors;\n`src/hash/maphash/maphash_purego.go`, Copyright 2023 The Go Authors;\n`src/runtime/hash64.go`, Copyright 2014 The Go Authors).\n\nFile `encoding/csv/csv_test.mbt` includes test vectors adapted from Go's\n`encoding/csv` package (`src/encoding/csv/reader_test.go` and\n`src/encoding/csv/writer_test.go`, Copyright 2011 The Go Authors).\n\nFiles `encoding/html/entity_table_gen.mbt`, `encoding/html/html.mbt`,\n`encoding/html/html_test.mbt`, and `encoding/html/html_bench_test.mbt` are\nadapted from Go's `html` package (`src/html/entity.go`, `src/html/escape.go`,\nCopyright 2010 The Go Authors; `src/html/escape_test.go`, Copyright 2013 The Go\nAuthors).\n\nFiles `mime/mime_test.mbt` and `mime/mime_wbtest.mbt` include test vectors\nadapted from Go's `mime` package (`src/mime/mediatype_test.go`, Copyright\n2010 The Go Authors), and the `mime` package follows the semantics of Go's\n`mime` package (`src/mime/mediatype.go` and `src/mime/grammar.go`, Copyright\n2010 The Go Authors; `src/mime/encodedword.go`, Copyright 2015 The Go\nAuthors).\n\nFiles `encoding/pem/pem.mbt`, `encoding/pem/pem_test.mbt`, and\n`encoding/pem/pem_wbtest.mbt` are adapted from Go's `encoding/pem` package\n(`src/encoding/pem/pem.go` and `src/encoding/pem/pem_test.go`, Copyright 2009\nThe Go Authors).\n\nFiles `math/complex/complex.mbt`, `math/complex/elem.mbt`,\n`math/complex/trig.mbt`, `math/complex/invtrig.mbt`, and\n`math/complex/complex_test.mbt` include algorithms and test vectors adapted from\nGo's `math/cmplx` and `runtime` packages (`src/math/cmplx/*.go` and\n`src/runtime/complex.go`, Copyright 2010 The Go Authors; with complex\nelementary function formulas originally from the Cephes Math Library Release\n2.8, Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier, freely\nredistributable without warranty).\n\nFile `net/url/url_test.mbt` includes test vectors adapted from Go's `net/url`\npackage (`src/net/url/url_test.go`, Copyright 2009 The Go Authors).\n\nLicense from Golang:\nCopyright 2009 The Go Authors.\n\nRedistribution and use in source and binary forms, with or without\nmodification, are permitted provided that the following conditions are\nmet:\n\n   * Redistributions of source code must retain the above copyright\nnotice, this list of conditions and the following disclaimer.\n   * Redistributions in binary form must reproduce the above\ncopyright notice, this list of conditions and the following disclaimer\nin the documentation and/or other materials provided with the\ndistribution.\n   * Neither the name of Google LLC nor the names of its\ncontributors may be used to endorse or promote products derived from\nthis software without specific prior written permission.\n\nTHIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS\n\"AS IS\" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT\nLIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR\nA PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT\nOWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,\nSPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT\nLIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,\nDATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY\nTHEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT\n(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE\nOF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.\n\nFile `float/exp.mbt`, `float/log.mbt`, `double/mod_nonjs.mbt` and `double/scalbn.mbt` is adapted from\n[musl](https://www.musl-libc.org/). Specifically:\n\n- `float/log.mbt` is adapted from `src/math/logf.c`, `src/math/logf_data.h`,\n  and `src/math/logf_data.c`.\n- `float/exp.mbt` is adapted from `src/math/expf.c`, `src/math/exp2f_data.h`,\n  and `src/math/exp2f_data.c`.\n- `double/mod_nonjs.mbt` is adapted from `src/math/fmod.c`.\n- `double/scalbn.mbt` is adapted from `src/math/scalbn.c`.\n- `math/hyperbolic.mbt` is adapted from `src/math/sinh.c`, `src/math/cosh.c`,\n`src/math/tanh.c`, `src/math/asinh.c`, `src/math/acosh.c`, and `src/math/atanh.c`.\n- The scaling in `math/hypot.mbt` is adapted from `src/math/hypot.c`.\n- `builtin/double_fma_soft.mbt` is adapted from `src/math/fma.c`.\n\n`float/log.mbt` and `float/exp.mbt` files are Copyright (c) 2017-2018 Arm Limited and licensed under the MIT\nlicense.\n\n`math/hypot.mbt` and `builtin/double_fma_soft.mbt` include code Copyright (c)\n2005-2020 Rich Felker, et al., licensed under the MIT license.\n\nHere is a copy of MIT license:\n\nCopyright (c) 2017-2018 Arm Limited.\nCopyright (c) 2005-2020 Rich Felker, et al.\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of\nthis software and associated documentation files (the “Software”), to deal in\nthe Software without restriction, including without limitation the rights to\nuse, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of\nthe Software, and to permit persons to whom the Software is furnished to do so,\nsubject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS\nFOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR\nCOPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER\nIN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN\nCONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n\n`double/mod_nonjs.mbt`, `double/scalbn.mbt`, `math/algebraic.mbt`,\n`math/log.mbt` and `math/pow.mbt` are licensed under the following license:\n\nCopyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.\n\nDeveloped at SunPro, a Sun Microsystems, Inc. business.\nPermission to use, copy, modify, and distribute this\nsoftware is freely granted, provided that this notice\nis preserved.\n\nCopyright (c) 1992-2026 The FreeBSD Project.\n\nRedistribution and use in source and binary forms, with or without\nmodification, are permitted provided that the following conditions\nare met:\n1. Redistributions of source code must retain the above copyright\n   notice, this list of conditions and the following disclaimer.\n2. Redistributions in binary form must reproduce the above copyright\n   notice, this list of conditions and the following disclaimer in the\n   documentation and/or other materials provided with the distribution.\n\nTHIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS ``AS IS'' AND\nANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE\nIMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE\nARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE\nFOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL\nDAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS\nOR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)\nHOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT\nLIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY\nOUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF\nSUCH DAMAGE.\n\nThe Shift-DFA in `async/websocket/utf8_dfa.mbt` is adapted from Orson Peters's\n“A Better UTF-8 Automaton” (https://orlp.net/blog/utf8-dfa/). The MoonBit\nadaptation integrates the DFA with the WebSocket streaming validator.\n\nZlib license (https://orlp.net/):\nCopyright (c) 2024 Orson Peters\n\nThis software is provided 'as-is', without any express or implied warranty. In\nno event will the authors be held liable for any damages arising from the use of\nthis software.\n\nPermission is granted to anyone to use this software for any purpose, including\ncommercial applications, and to alter it and redistribute it freely, subject to\nthe following restrictions:\n\n 1. The origin of this software must not be misrepresented; you must not claim\n    that you wrote the original software. If you use this software in a product,\n    an acknowledgment in the product documentation would be appreciated but is\n    not required.\n\n 2. Altered source versions must be plainly marked as such, and must not be\n    misrepresented as being the original software.\n\n 3. This notice may not be removed or altered from any source distribution.\n";
const {file_kind,scan,audit,audit_merge}=(()=>{
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0TPB4IterGUsRPB3MapGsbEEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
var _M0FPB19js__last__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (start === 0) return s.lastIndexOf(p, end - p.length);
  const i = s.substring(start, end).lastIndexOf(p);
  return i < 0 ? i : start + i;
};
function _M0TPB5ArrayGRP28DaliBerr9guidtrail4LinkE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail7OutsideE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGRP28DaliBerr9guidtrail7BindingbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP28DaliBerr9guidtrail4FactE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGsEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP28DaliBerr9guidtrail7OutsideE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP28DaliBerr9guidtrail6ParentE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGRP28DaliBerr9guidtrail7BindingbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB3MapGsbEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGssEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsRP28DaliBerr9guidtrail7OutsideEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGRP28DaliBerr9guidtrail5EventE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGRP28DaliBerr9guidtrail4FactE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext4Root() {}
_M0DTPC14json13DecodeContext4Root.prototype.$tag = 0;
var _M0DTPC14json13DecodeContext4Root__ = new _M0DTPC14json13DecodeContext4Root();
function _M0DTPC14json13DecodeContext3Key(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext3Key.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext5Index(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext5Index.prototype.$tag = 2;
function _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4LinkERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4LinkERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4LinkERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4LinkERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP28DaliBerr9guidtrail4Link(param0, param1, param2, param3) {
  this.line = param0;
  this.guid = param1;
  this.file_id = param2;
  this.owner = param3;
}
function _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP28DaliBerr9guidtrail4Fact(param0, param1, param2, param3, param4, param5, param6) {
  this.path = param0;
  this.kind = param1;
  this.guid = param2;
  this.folder = param3;
  this.anchors = param4;
  this.links = param5;
  this.status = param6;
}
function _M0TP28DaliBerr9guidtrail12BlockPointer(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.parent = param0;
  this.column = param1;
  this.id_line = param2;
  this.file_id = param3;
  this.guid = param4;
  this.has_guid = param5;
  this.has_type = param6;
  this.invalid = param7;
}
function _M0TP28DaliBerr9guidtrail6Reader(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.refs = param0;
  this.owner = param1;
  this.indent = param2;
  this.quote = param3;
  this.escaped = param4;
  this.depth = param5;
  this.start = param6;
  this.length = param7;
  this.maybe = param8;
  this.partial = param9;
  this.text = param10;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28DaliBerr9guidtrail5Event(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.level = param0;
  this.code = param1;
  this.file = param2;
  this.line = param3;
  this.guid = param4;
  this.file_id = param5;
  this.owner = param6;
  this.previous = param7;
  this.related = param8;
  this.detail = param9;
  this.via = param10;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail4SiteE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28DaliBerr9guidtrail7Catalog(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.entries = param0;
  this.files = param1;
  this.by_path = param2;
  this.by_guid = param3;
  this.objects = param4;
  this.meta_gap = param5;
  this.incomplete = param6;
  this.asset_count = param7;
  this.ignored = param8;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail4FactE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP28DaliBerr9guidtrail4FactEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRPB3MapGsbEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28DaliBerr9guidtrail5Check(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.code = param0;
  this.target = param1;
  this.guid = param2;
  this.file_id = param3;
  this.reports = param4;
  this.affected_files = param5;
  this.scene_count = param6;
  this.scenes = param7;
  this.sample = param8;
}
function _M0TP28DaliBerr9guidtrail4Site(param0, param1) {
  this.file = param0;
  this.line = param1;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGRP28DaliBerr9guidtrail5EventEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail5EventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail7ClusterE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28DaliBerr9guidtrail7Cluster(param0, param1) {
  this.key = param0;
  this.members = param1;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail5CheckE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP28DaliBerr9guidtrail6ParentEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28DaliBerr9guidtrail6Parent(param0, param1) {
  this.from = param0;
  this.site = param1;
}
function _M0TP28DaliBerr9guidtrail7Summary(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
  this.assets = param0;
  this.metadata = param1;
  this.objects = param2;
  this.links = param3;
  this.in_scope = param4;
  this.checked_ids = param5;
  this.outside = param6;
  this.outside_groups = param7;
  this.ignored = param8;
  this.incomplete = param9;
  this.baseline_incomplete = param10;
  this.errors = param11;
  this.warnings = param12;
  this.notes = param13;
  this.omitted = param14;
  this.group_count = param15;
}
function _M0TP28DaliBerr9guidtrail6Report(param0, param1, param2, param3, param4, param5) {
  this.schema = param0;
  this.compared = param1;
  this.summary = param2;
  this.findings = param3;
  this.unknown = param4;
  this.checks = param5;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28DaliBerr9guidtrail5Graph(param0, param1, param2, param3, param4, param5) {
  this.edges = param0;
  this.outside = param1;
  this.pointers = param2;
  this.checked_ids = param3;
  this.out_of_scope = param4;
  this.in_scope = param5;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRP28DaliBerr9guidtrail7OutsideEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28DaliBerr9guidtrail7Outside(param0, param1, param2) {
  this.guid = param0;
  this.site = param1;
  this.uses = param2;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail4EdgeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28DaliBerr9guidtrail4Edge(param0, param1) {
  this.to = param0;
  this.site = param1;
}
function _M0TP28DaliBerr9guidtrail6Review(param0, param1, param2) {
  this.scope = param0;
  this.graph = param1;
  this.events = param2;
}
function _M0TPB9ArrayViewGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28DaliBerr9guidtrail7Binding(param0, param1, param2, param3, param4) {
  this.source = param0;
  this.metadata = param1;
  this.owner = param2;
  this.guid = param3;
  this.file_id = param4;
}
function _M0DTP28DaliBerr9guidtrail14TargetEvidence7Present(param0) {
  this._0 = param0;
}
_M0DTP28DaliBerr9guidtrail14TargetEvidence7Present.prototype.$tag = 0;
function _M0DTP28DaliBerr9guidtrail14TargetEvidence6Absent() {}
_M0DTP28DaliBerr9guidtrail14TargetEvidence6Absent.prototype.$tag = 1;
var _M0DTP28DaliBerr9guidtrail14TargetEvidence6Absent__ = new _M0DTP28DaliBerr9guidtrail14TargetEvidence6Absent();
function _M0DTP28DaliBerr9guidtrail14TargetEvidence7Unknown() {}
_M0DTP28DaliBerr9guidtrail14TargetEvidence7Unknown.prototype.$tag = 2;
var _M0DTP28DaliBerr9guidtrail14TargetEvidence7Unknown__ = new _M0DTP28DaliBerr9guidtrail14TargetEvidence7Unknown();
function _M0TPB9ArrayViewGURP28DaliBerr9guidtrail7BindingbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28DaliBerr9guidtrail8CrossingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28DaliBerr9guidtrail8Crossing(param0, param1, param2, param3, param4, param5) {
  this.reference_side = param0;
  this.changed_side = param1;
  this.source_guid = param2;
  this.reference = param3;
  this.target = param4;
  this.issue = param5;
}
function _M0TP28DaliBerr9guidtrail13BranchSummary(param0, param1, param2, param3) {
  this.errors = param0;
  this.warnings = param1;
  this.incomplete = param2;
  this.outside = param3;
}
function _M0TP28DaliBerr9guidtrail11MergeReport(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.schema = param0;
  this.left = param1;
  this.right = param2;
  this.merged = param3;
  this.attribution_complete = param4;
  this.cross_count = param5;
  this.crossings = param6;
  this.omitted = param7;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC15error5ErrorE2Ok.prototype.$tag = 1;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS448 = 4294967295n;
var _M0MPB4Iter4nextN6constrS507GUsRPB3MapGsbEEE = 0;
var _M0MPB4Iter4nextN6constrS508GUsRPB3MapGsbEEE = 0;
var _M0MPB4Iter4nextN6constrS547GcE = 0;
var _M0MPB4Iter4nextN6constrS548GcE = 0;
var _M0MPB4Iter4IterN6constrS584GUsRPB3MapGsbEEE = 0;
var _M0MPB4Iter4IterN6constrS614GcE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3141 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3142 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3143 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3144 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3145 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3146 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3147 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3148 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3149 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3150 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3151 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3152 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3153 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3154 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3155 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3156 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3157 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3158 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3159 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3160 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3161 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3162 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3163 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3164 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3165 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3166 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3167 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3168 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3169 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3170 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3171 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3172 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3173 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3174 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3175 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3176 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3177 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3178 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3179 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3180 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3181 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3182 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3183 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3184 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3185 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3186 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3187 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3188 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3189 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3190 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3191 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3192 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3193 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3194 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3195 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3196 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3197 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3198 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3199 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3200 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3201 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS3141, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3142, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3143, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3144, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3145, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3146, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3147, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3148, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3149, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3150, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3151, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3152, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3153, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3154, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3155, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3156, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3157, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3158, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3159, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3160, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3161, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3162, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3163, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3164, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3165, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3166, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3167, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3168, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3169, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3170, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3171, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3172, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3173, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3174, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3175, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3176, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3177, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3178, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3179, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3180, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3181, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3182, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3183, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3184, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3185, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3186, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3187, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3188, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3189, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3190, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3191, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3192, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3193, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3194, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3195, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3196, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3197, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3198, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3199, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3200, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3201];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS3367 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS3683 = 0n;
var _M0MPC16string10StringView4findN6constrS828 = 0;
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4374 = new _M0TPC16string10StringView("Assets/", 0, 7);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4375 = new _M0TPC16string10StringView("\\", 0, 1);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4376 = new _M0TPC16string10StringView(".meta", 0, 5);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4377 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4378 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4379 = new _M0TPC16string10StringView("..", 0, 2);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4380 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4381 = new _M0TPC16string10StringView("~", 0, 1);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4382 = new _M0TPC16string10StringView(".tmp", 0, 4);
var _M0FP28DaliBerr9guidtrail10file__kindN6recordS4383 = new _M0TPC16string10StringView(".meta", 0, 5);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MPC16string10StringView11trim__startN6recordS1271 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView9trim__endN6recordS1286 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4trimN6recordS1256 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP28DaliBerr9guidtrail7decimalN6recordS4411 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP28DaliBerr9guidtrail7decimalN6recordS4412 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP28DaliBerr9guidtrail7decimalN6recordS4413 = new _M0TPC16string10StringView("0", 0, 1);
var _M0FP28DaliBerr9guidtrail7decimalN6constrS4414 = "0";
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4478 = new _M0TPC16string10StringView("#", 0, 1);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4479 = new _M0TPC16string10StringView("-", 0, 1);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4480 = new _M0TPC16string10StringView("- ", 0, 2);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4481 = new _M0TPC16string10StringView("-", 0, 1);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4482 = new _M0TPC16string10StringView("#", 0, 1);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4483 = new _M0TPC16string10StringView(":", 0, 1);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4484 = new _M0TPC16string10StringView(" #", 0, 2);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4485 = new _M0TPC16string10StringView("fileID", 0, 6);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4486 = new _M0TPC16string10StringView("guid", 0, 4);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4487 = new _M0TPC16string10StringView("type", 0, 4);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4488 = new _M0TPC16string10StringView("fileID", 0, 6);
var _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4489 = new _M0TPC16string10StringView("fileID", 0, 6);
var _M0FP28DaliBerr9guidtrail10header__idN6recordS4430 = new _M0TPC16string10StringView("--- !u!", 0, 7);
var _M0FP28DaliBerr9guidtrail10header__idN6recordS4431 = new _M0TPC16string10StringView(" &", 0, 2);
var _M0FP28DaliBerr9guidtrail10header__idN6recordS4432 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0MP28DaliBerr9guidtrail6Reader10close__mapN6recordS4508 = new _M0TPC16string10StringView("fileID", 0, 6);
var _M0MP28DaliBerr9guidtrail6Reader10close__mapN6recordS4509 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP28DaliBerr9guidtrail6Reader10close__mapN6recordS4510 = new _M0TPC16string10StringView(":", 0, 1);
var _M0MP28DaliBerr9guidtrail6Reader4flowN6recordS4545 = new _M0TPC16string10StringView("fileID", 0, 6);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4566 = new _M0TPC16string10StringView("version https://git-lfs.github.com/spec/", 0, 40);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4567 = new _M0TPC16string10StringView("\u0000", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4568 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4569 = new _M0TPC16string10StringView("%YAML", 0, 5);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4570 = new _M0TPC16string10StringView("--- !u!", 0, 7);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4571 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4572 = new _M0TPC16string10StringView("<<<<<<< ", 0, 8);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4573 = new _M0TPC16string10StringView(">>>>>>> ", 0, 8);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4574 = new _M0TPC16string10StringView("=======", 0, 7);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4575 = new _M0TPC16string10StringView("guid:", 0, 5);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4576 = new _M0TPC16string10StringView(" #", 0, 2);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4577 = new _M0TPC16string10StringView("folderAsset:", 0, 12);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4578 = new _M0TPC16string10StringView("yes", 0, 3);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4579 = new _M0TPC16string10StringView("--- !u!", 0, 7);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4580 = new _M0TPC16string10StringView("{", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4581 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4582 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4583 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4584 = new _M0TPC16string10StringView("'", 0, 1);
var _M0FP28DaliBerr9guidtrail4stemN6recordS4653 = new _M0TPC16string10StringView(".meta", 0, 5);
var _M0FP28DaliBerr9guidtrail7catalogN6recordS4658 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP28DaliBerr9guidtrail13trace__scenesN6recordS4819 = new _M0TPC16string10StringView(".unity", 0, 6);
var _M0FP28DaliBerr9guidtrail10prioritiesN6recordS4799 = new _M0TPC16string10StringView(".unity", 0, 6);
var _M0FP28DaliBerr9guidtrail17attribute__lossesN6recordS5031 = new _M0TPC16string10StringView(".meta", 0, 5);
var _M0FPC28internal7strconv17parse__scientificN8exp__numS3239 = 0n;
var _M0FP28DaliBerr9guidtrail12decode__rowsN6recordS5110 = new _M0TPC16string10StringView("Unexpected fact shape", 0, 21);
var _M0FP28DaliBerr9guidtrail12decode__rowsN6recordS5111 = new _M0TPC16string10StringView("Unexpected pointer", 0, 18);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP28DaliBerr9guidtrail7ClusterEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP28DaliBerr9guidtrail7ClusterEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_0(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS429(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS429((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS429((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS448);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS448);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS448));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0MPB6Hasher7combineGRP28DaliBerr9guidtrail7BindingE(self, value) {
  _M0IP28DaliBerr9guidtrail7BindingPB4Hash13hash__combine(value, self);
}
function _M0IPC15tuple6Tuple6PB7Compare7compareGisisssE(self, other) {
  const t0 = $compare_int(self._0, other._0);
  if (t0 === 0) {
    const t1 = _M0IPC16string6StringPB7Compare7compare(self._1, other._1);
    if (t1 === 0) {
      const t2 = $compare_int(self._2, other._2);
      if (t2 === 0) {
        const t3 = _M0IPC16string6StringPB7Compare7compare(self._3, other._3);
        if (t3 === 0) {
          const t4 = _M0IPC16string6StringPB7Compare7compare(self._4, other._4);
          return t4 === 0 ? _M0IPC16string6StringPB7Compare7compare(self._5, other._5) : t4;
        } else {
          return t3;
        }
      } else {
        return t2;
      }
    } else {
      return t1;
    }
  } else {
    return t0;
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGOsE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGsE(x, y);
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRP28DaliBerr9guidtrail7BindingE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP28DaliBerr9guidtrail7BindingE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPB3MapGsbEEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS508GUsRPB3MapGsbEEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS507GUsRPB3MapGsbEEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS548GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS547GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0FPB4failGuE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0MPB4Iter4IterGUsRPB3MapGsbEEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS584GUsRPB3MapGsbEEE;
  }
  return new _M0TPB4IterGUsRPB3MapGsbEEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS614GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS828;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB31rev__find__pattern__kmp__before(target, pattern, candidate_end) {
  if (candidate_end > 0) {
    const m = pattern.end - pattern.start | 0;
    const table = _M0FPB19kmp__failure__table(pattern);
    const scan_end = (candidate_end + m | 0) - 1 | 0;
    let k = 0;
    let best = -1;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < scan_end) {
        const c = target.str.charCodeAt(target.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$2 = k - 1 | 0;
            k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (k === m) {
          best = (i - m | 0) + 1 | 0;
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return best >= 0 ? best : undefined;
  } else {
    return undefined;
  }
}
function _M0FPB41rev__find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = candidate_end - 1 | 0;
  let _tmp$2 = candidate_end > start;
  while (true) {
    const pos = _tmp;
    const _more = _tmp$2;
    if (_more) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos - 1 | 0;
      _tmp$2 = pos > start;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB47rev__find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB41rev__find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB27rev__find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  const last_candidate = target_len - pattern_len | 0;
  let _tmp = (target_start + last_candidate | 0) + 1 | 0;
  let _tmp$2 = 0;
  while (true) {
    const candidate_end = _tmp;
    const failures = _tmp$2;
    if (candidate_end > target_start) {
      const found = _M0FPB47rev__find__two__anchor__candidate__from__string(target.str, target_start, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const candidate = found - target_start | 0;
      const failures$2 = failures + 1 | 0;
      const scanned = last_candidate - candidate | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB31rev__find__pattern__kmp__before(target, pattern, candidate);
      }
      _tmp = found;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB29rev__find__code__unit__scalar(data, start, end, code) {
  let _tmp = end - 1 | 0;
  let _tmp$2 = end > start;
  while (true) {
    const pos = _tmp;
    const _more = _tmp$2;
    if (_more) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos - 1 | 0;
      _tmp$2 = pos > start;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB35rev__find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB29rev__find__code__unit__scalar(data, start, end, code) : _M0FPB19js__last__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB33rev__find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB35rev__find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView21rev__find__code__unit(self, code) {
  const found = _M0FPB33rev__find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView9rev__find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return self.end - self.start | 0;
    }
    case 1: {
      return _M0MPC16string10StringView21rev__find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB27rev__find__by__two__anchors(self, str);
    }
  }
}
function _M0MPC16string6String9rev__find(self, str) {
  return _M0MPC16string10StringView9rev__find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView13strip__suffix(self, suffix) {
  const self_len = self.end - self.start | 0;
  const suffix_len = suffix.end - suffix.start | 0;
  return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
}
function _M0MPC16string6String13strip__suffix(self, suffix) {
  return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC16string6String13strip__prefix(self, prefix) {
  return _M0MPC16string10StringView13strip__prefix(new _M0TPC16string10StringView(self, 0, self.length), prefix);
}
function _M0MPC15array5Array13Array_2einnerGRP28DaliBerr9guidtrail4LinkE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRP28DaliBerr9guidtrail4LinkE([], 0) : new _M0TPB5ArrayGRP28DaliBerr9guidtrail4LinkE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self, new_cap);
}
function _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS1256;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string10StringView19trim__start_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView24trim__start__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, self.end);
  }
}
function _M0MPC16string10StringView11trim__start(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView11trim__startN6recordS1271;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView19trim__start_2einner(self, chars);
}
function _M0MPC16string10StringView17trim__end_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const end = _M0FPB24string__trim__end__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, self.start, end);
  }
}
function _M0MPC16string10StringView9trim__end(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView9trim__endN6recordS1286;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView17trim__end_2einner(self, chars);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsRPB3MapGsbEEE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPC16string10StringView11split__once(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return { _0: _M0MPC16string10StringView12unsafe__view(self, 0, _index), _1: _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0) };
  }
}
function _M0MPC16string10StringView6before(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return _M0MPC16string10StringView12unsafe__view(self, 0, _index);
  }
}
function _M0MPC16string10StringView5after(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0);
  }
}
function _M0MPB4Iter9to__arrayGRP28DaliBerr9guidtrail7OutsideE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRP28DaliBerr9guidtrail7OutsideE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRP28DaliBerr9guidtrail4LinkE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPB3MapGsbEEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0MPC15array9ArrayView9to__ownedGsE(self) {
  const len = self.end - self.start | 0;
  return len === 0 ? new _M0TPB5ArrayGsE([], 0) : _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len, len, self.start, 0);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGssE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGRP28DaliBerr9guidtrail7BindingbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGRP28DaliBerr9guidtrail7BindingbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGRP28DaliBerr9guidtrail7BindingbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGRP28DaliBerr9guidtrail7BindingbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGssE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGRP28DaliBerr9guidtrail7BindingbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGRP28DaliBerr9guidtrail7BindingbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGRP28DaliBerr9guidtrail7BindingbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGssE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGRP28DaliBerr9guidtrail7BindingbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGRP28DaliBerr9guidtrail7BindingbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGRP28DaliBerr9guidtrail7BindingbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGRP28DaliBerr9guidtrail7BindingbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGssE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGssE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGRP28DaliBerr9guidtrail7BindingbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGRP28DaliBerr9guidtrail7BindingbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail4FactE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP28DaliBerr9guidtrail4FactE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP28DaliBerr9guidtrail4FactE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IP28DaliBerr9guidtrail7BindingPB2Eq5equal(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail7OutsideE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP28DaliBerr9guidtrail7OutsideE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP28DaliBerr9guidtrail7OutsideE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail6ParentE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP28DaliBerr9guidtrail6ParentE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP28DaliBerr9guidtrail6ParentE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGRP28DaliBerr9guidtrail7BindingbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGRP28DaliBerr9guidtrail7BindingbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGRP28DaliBerr9guidtrail7BindingbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGRP28DaliBerr9guidtrail7BindingbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IP28DaliBerr9guidtrail7BindingPB2Eq5equal(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGRP28DaliBerr9guidtrail7BindingbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGRP28DaliBerr9guidtrail7BindingbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGRP28DaliBerr9guidtrail7BindingbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGRP28DaliBerr9guidtrail7BindingbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB3MapGsbEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB3MapGsbEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB3MapGsbEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP28DaliBerr9guidtrail4FactE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail4FactE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGsEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(self, key, value) {
  _M0MPB3Map15set__with__hashGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(self, key, value, _M0IP016_24default__implPB4Hash4hashGRP28DaliBerr9guidtrail7BindingE(key));
}
function _M0MPB3Map3setGsRP28DaliBerr9guidtrail7OutsideE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail7OutsideE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP28DaliBerr9guidtrail6ParentE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail6ParentE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGRP28DaliBerr9guidtrail7BindingbE(self, key, value) {
  _M0MPB3Map15set__with__hashGRP28DaliBerr9guidtrail7BindingbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGRP28DaliBerr9guidtrail7BindingE(key));
}
function _M0MPB3Map3setGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB3MapGsbEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB3MapGsbEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP28DaliBerr9guidtrail4FactE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP28DaliBerr9guidtrail4FactE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGsEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGsEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP28DaliBerr9guidtrail7OutsideE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP28DaliBerr9guidtrail7OutsideE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP28DaliBerr9guidtrail6ParentE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP28DaliBerr9guidtrail6ParentE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGRP28DaliBerr9guidtrail7BindingbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGRP28DaliBerr9guidtrail7BindingbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGRP28DaliBerr9guidtrail7BindingbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB3MapGsbEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB3MapGsbEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGsEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP28DaliBerr9guidtrail7BindingE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IP28DaliBerr9guidtrail7BindingPB2Eq5equal(_entry.key, key)) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP28DaliBerr9guidtrail6ParentE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB3MapGsbEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13get__or__initGsRPB5ArrayGsEE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map13get__or__initGsRP28DaliBerr9guidtrail7OutsideE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRP28DaliBerr9guidtrail7OutsideE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map13get__or__initGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map13get__or__initGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP28DaliBerr9guidtrail4FactE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPB5ArrayGsEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP28DaliBerr9guidtrail7BindingE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IP28DaliBerr9guidtrail7BindingPB2Eq5equal(_entry.key, key)) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGRP28DaliBerr9guidtrail7BindingbE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP28DaliBerr9guidtrail7BindingE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IP28DaliBerr9guidtrail7BindingPB2Eq5equal(_entry.key, key)) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGssE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGssEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPB3MapGsbEEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GssE(self) {
  return _M0MPB3Map4iterGssE(self);
}
function _M0MPB3Map6valuesGsRP28DaliBerr9guidtrail7OutsideE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRP28DaliBerr9guidtrail7OutsideEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPB3MapGsbEEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _value;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB5Iter24nextGssE(self) {
  return _M0MPB4Iter4nextGUsRPB3MapGsbEEE(self);
}
function _M0MPB6Hasher13combine__bool(self, value) {
  _M0MPB6Hasher13combine__uint(self, value ? 1 : 0);
}
function _M0MPB6Hasher15combine__string(self, value) {
  const _bind = value.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = value.charCodeAt(_);
      _M0MPB6Hasher13combine__uint(self, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IPC16string6StringPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher15combine__string(hasher, self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char18is__ascii__control(self) {
  return self >= 0 && self <= 31 ? true : self === 127;
}
function _M0MPC14char4Char16is__ascii__digit(self) {
  return self >= 48 && self <= 57;
}
function _M0MPC14char4Char21is__ascii__whitespace(self) {
  return self >= 9 && self <= 13 ? true : self === 32;
}
function _M0IPC14bool4BoolPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher13combine__bool(hasher, self);
}
function _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP28DaliBerr9guidtrail5EventE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP28DaliBerr9guidtrail5EventE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP28DaliBerr9guidtrail5EventE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGRP28DaliBerr9guidtrail5EventE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S2701GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S2702GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S2701GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2701GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2701GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP28DaliBerr9guidtrail5EventE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S2702GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2702GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2702GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S2702GRP28DaliBerr9guidtrail5EventE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP28DaliBerr9guidtrail5EventE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP28DaliBerr9guidtrail5EventE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP28DaliBerr9guidtrail5EventE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP28DaliBerr9guidtrail5EventE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP28DaliBerr9guidtrail5EventE(_M0MPC15array12MutArrayView5sliceGRP28DaliBerr9guidtrail5EventE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP28DaliBerr9guidtrail5EventE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP28DaliBerr9guidtrail5EventE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP28DaliBerr9guidtrail5EventE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP28DaliBerr9guidtrail5EventE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP28DaliBerr9guidtrail5EventE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP28DaliBerr9guidtrail5EventE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP28DaliBerr9guidtrail5EventE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP28DaliBerr9guidtrail5EventE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP28DaliBerr9guidtrail5EventE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP28DaliBerr9guidtrail5EventE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP28DaliBerr9guidtrail5EventE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP28DaliBerr9guidtrail5EventE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP28DaliBerr9guidtrail5EventE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP28DaliBerr9guidtrail5EventE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView13sort__by__keyGRP28DaliBerr9guidtrail4FactsE(self, map) {
  _M0FPB22fixed__quick__sort__byGRP28DaliBerr9guidtrail5EventE(self, (a, b) => _M0IPC16string6StringPB7Compare7compare(map(a), map(b)), undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView8sort__byGRP28DaliBerr9guidtrail5EventE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP28DaliBerr9guidtrail5EventE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array13sort__by__keyGRP28DaliBerr9guidtrail4FactsE(self, map) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView13sort__by__keyGRP28DaliBerr9guidtrail4FactsE(new _M0TPB12MutArrayViewGRP28DaliBerr9guidtrail4FactE(self.buf, 0, _bind), map);
}
function _M0MPC15array5Array8sort__byGRP28DaliBerr9guidtrail5EventE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP28DaliBerr9guidtrail5EventE(new _M0TPB12MutArrayViewGRP28DaliBerr9guidtrail5EventE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS3239, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS3367;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json13DecodeContext4copy(self) {
  switch (self.$tag) {
    case 0: {
      return _M0DTPC14json13DecodeContext4Root__;
    }
    case 1: {
      const _Key = self;
      const _parent = _Key._0;
      const _key = _Key._1;
      return new _M0DTPC14json13DecodeContext3Key(_M0MPC14json13DecodeContext4copy(_parent), _key);
    }
    default: {
      const _Index = self;
      const _parent$2 = _Index._0;
      const _index = _Index._1;
      return new _M0DTPC14json13DecodeContext5Index(_M0MPC14json13DecodeContext4copy(_parent$2), _index);
    }
  }
}
function _M0MPC14json13DecodeContext5error(self, message) {
  return new _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError({ _0: _M0MPC14json13DecodeContext4copy(self), _1: message });
}
function _M0FPC14json13decode__errorGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(path, msg) {
  return new _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGiE(path, msg) {
  return new _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGuE(path, msg) {
  return new _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGbE(path, msg) {
  return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json8to__jsonGRP28DaliBerr9guidtrail11MergeReportE(value) {
  return _M0IP28DaliBerr9guidtrail11MergeReportPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP28DaliBerr9guidtrail4FactE(value) {
  return _M0IP28DaliBerr9guidtrail4FactPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP28DaliBerr9guidtrail6ReportE(value) {
  return _M0IP28DaliBerr9guidtrail6ReportPC14json6ToJson8to__json(value);
}
function _M0IPC14bool4BoolPC14json6ToJson8to__json(self) {
  return self ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__;
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  const _p = self + 0;
  const _p$2 = undefined;
  return new _M0DTPC14json4Json6Number(_p, _p$2);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail5EventE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP28DaliBerr9guidtrail5EventPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail4LinkE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP28DaliBerr9guidtrail4LinkPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = new _M0DTPC14json4Json6String(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail4SiteE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP28DaliBerr9guidtrail4SitePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail5CheckE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP28DaliBerr9guidtrail5CheckPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail8CrossingE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP28DaliBerr9guidtrail8CrossingPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail7OutsideE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP28DaliBerr9guidtrail7OutsidePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS3683;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = ctx.input;
          const _scanner_data_start_448 = _scanner_data_447.start;
          const _scan_cursor_453 = ctx.offset;
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_450 - _scanner_data_start_448 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_445 - _scanner_data_start_448 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = ctx.input;
  const _scanner_data_start_267 = _scanner_data_266.start;
  const _scan_cursor_301 = ctx.offset;
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      const _p = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_264 - _scanner_data_start_267 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = ctx.input;
  const _scanner_data_start_627 = _scanner_data_626.start;
  const _scan_cursor_637 = ctx.offset;
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      const _p = _match_end_629 - _scanner_data_start_627 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_624 - _scanner_data_start_627 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = ctx.input;
  const _scanner_data_start_661 = _scanner_data_660.start;
  const _scan_cursor_671 = ctx.offset;
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_658 - _scanner_data_start_661 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(_vec, value$2);
          const _scanner_data_510 = ctx.input;
          const _scanner_data_start_511 = _scanner_data_510.start;
          const _scan_cursor_522 = ctx.offset;
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_508 - _scanner_data_start_511 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = ctx.input;
          const _scanner_data_start_549 = _scanner_data_548.start;
          const _scan_cursor_560 = ctx.offset;
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_546 - _scanner_data_start_549 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(vec, value);
    const _scanner_data_590 = ctx.input;
    const _scanner_data_start_591 = _scanner_data_590.start;
    const _scan_cursor_602 = ctx.offset;
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_588 - _scanner_data_start_591 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = ctx.input;
    const _scanner_data_start_700 = _scanner_data_699.start;
    const _scan_cursor_711 = ctx.offset;
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_697 - _scanner_data_start_700 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPB3MapGsbEEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGssE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC14json18from__json_2einnerGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(json, path) {
  return _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP28DaliBerr9guidtrail4FactE(json, path);
}
function _M0FPC14json10from__jsonGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(json, path);
}
function _M0IPC14bool4BoolPC14json8FromJson10from__json(json, path) {
  switch (json.$tag) {
    case 1: {
      return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(true);
    }
    case 2: {
      return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(false);
    }
    default: {
      return _M0FPC14json13decode__errorGbE(path, "Bool::from_json: expected boolean");
    }
  }
}
function _M0IPC13int3IntPC14json8FromJson10from__json(json, path) {
  _L: {
    if (json.$tag === 3) {
      const _Number = json;
      const _n = _Number._0;
      if (_n !== _M0FPC16double8infinity) {
        if (_n !== _M0FPC16double13neg__infinity) {
          if (_n === _M0MPC16double6Double5floor(_n)) {
            if (_n > 2147483647 || _n < -2147483648) {
              const _bind = _M0FPC14json13decode__errorGuE(path, "Int::from_json: overflow");
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _ok._0;
              } else {
                return _bind;
              }
            }
            return new _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok(_M0MPC16double6Double7to__int(_n));
          } else {
            return _M0FPC14json13decode__errorGiE(path, "Int::from_json: expected integer");
          }
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return _M0FPC14json13decode__errorGiE(path, "Int::from_json: expected number");
}
function _M0IPC16string6StringPC14json8FromJson10from__json(json, path) {
  if (json.$tag === 4) {
    const _String = json;
    const _a = _String._0;
    return new _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(_a);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(path, "String::from_json: expected string");
  }
}
function _M0FPC14json16decode__elementsGRP28DaliBerr9guidtrail4LinkE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP28DaliBerr9guidtrail4LinkE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP28DaliBerr9guidtrail4LinkPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4LinkERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4LinkERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGsE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP28DaliBerr9guidtrail4LinkE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRP28DaliBerr9guidtrail4FactE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP28DaliBerr9guidtrail4LinkE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP28DaliBerr9guidtrail4FactPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP28DaliBerr9guidtrail4LinkE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP28DaliBerr9guidtrail4LinkE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGsE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP28DaliBerr9guidtrail4FactE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP28DaliBerr9guidtrail4FactE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(path, "Array::from_json: expected array");
  }
}
function _M0IP28DaliBerr9guidtrail5EventPC14json6ToJson8to__json(_x_467) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_467.level;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "level", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_467.code;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "code", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_467.file;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "file", new _M0DTPC14json4Json6String(_p$3));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", _M0IPC13int3IntPC14json6ToJson8to__json(_x_467.line));
  const _p$4 = _x_467.guid;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "guid", new _M0DTPC14json4Json6String(_p$4));
  const _p$5 = _x_467.file_id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "file_id", new _M0DTPC14json4Json6String(_p$5));
  const _p$6 = _x_467.owner;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "owner", new _M0DTPC14json4Json6String(_p$6));
  const _p$7 = _x_467.previous;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "previous", new _M0DTPC14json4Json6String(_p$7));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "related", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_467.related));
  const _p$8 = _x_467.detail;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "detail", new _M0DTPC14json4Json6String(_p$8));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "via", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail4SiteE(_x_467.via));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail13BranchSummaryPC14json6ToJson8to__json(_x_464) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "errors", _M0IPC13int3IntPC14json6ToJson8to__json(_x_464.errors));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "warnings", _M0IPC13int3IntPC14json6ToJson8to__json(_x_464.warnings));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "incomplete", _M0IPC13int3IntPC14json6ToJson8to__json(_x_464.incomplete));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "outside", _M0IPC13int3IntPC14json6ToJson8to__json(_x_464.outside));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail7SummaryPC14json6ToJson8to__json(_x_461) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "assets", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.assets));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "metadata", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.metadata));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "objects", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.objects));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "links", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.links));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "in_scope", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.in_scope));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "checked_ids", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.checked_ids));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "outside", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.outside));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "outside_groups", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.outside_groups));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "ignored", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.ignored));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "incomplete", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.incomplete));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "baseline_incomplete", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.baseline_incomplete));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "errors", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.errors));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "warnings", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.warnings));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "notes", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.notes));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "omitted", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.omitted));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "group_count", _M0IPC13int3IntPC14json6ToJson8to__json(_x_461.group_count));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail4SitePC14json6ToJson8to__json(_x_458) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_458.file;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "file", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", _M0IPC13int3IntPC14json6ToJson8to__json(_x_458.line));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail5CheckPC14json6ToJson8to__json(_x_455) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_455.code;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "code", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_455.target;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "target", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_455.guid;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "guid", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_455.file_id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "file_id", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reports", _M0IPC13int3IntPC14json6ToJson8to__json(_x_455.reports));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "affected_files", _M0IPC13int3IntPC14json6ToJson8to__json(_x_455.affected_files));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "scene_count", _M0IPC13int3IntPC14json6ToJson8to__json(_x_455.scene_count));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "scenes", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_455.scenes));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "sample", _M0IP28DaliBerr9guidtrail4SitePC14json6ToJson8to__json(_x_455.sample));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail11MergeReportPC14json6ToJson8to__json(_x_452) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_452.schema;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "schema", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "left", _M0IP28DaliBerr9guidtrail13BranchSummaryPC14json6ToJson8to__json(_x_452.left));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "right", _M0IP28DaliBerr9guidtrail13BranchSummaryPC14json6ToJson8to__json(_x_452.right));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "merged", _M0IP28DaliBerr9guidtrail6ReportPC14json6ToJson8to__json(_x_452.merged));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "attribution_complete", _M0IPC14bool4BoolPC14json6ToJson8to__json(_x_452.attribution_complete));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cross_count", _M0IPC13int3IntPC14json6ToJson8to__json(_x_452.cross_count));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "crossings", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail8CrossingE(_x_452.crossings));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "omitted", _M0IPC13int3IntPC14json6ToJson8to__json(_x_452.omitted));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail8CrossingPC14json6ToJson8to__json(_x_449) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_449.reference_side;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reference_side", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_449.changed_side;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "changed_side", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_449.source_guid;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "source_guid", new _M0DTPC14json4Json6String(_p$3));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reference", _M0IP28DaliBerr9guidtrail4SitePC14json6ToJson8to__json(_x_449.reference));
  const _p$4 = _x_449.target;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "target", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "issue", _M0IP28DaliBerr9guidtrail5EventPC14json6ToJson8to__json(_x_449.issue));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail7BindingPB2Eq5equal(_x_445, _x_446) {
  return _x_445.source === _x_446.source && _x_445.metadata === _x_446.metadata && _x_445.owner === _x_446.owner && _x_445.guid === _x_446.guid && _x_445.file_id === _x_446.file_id;
}
function _M0IP28DaliBerr9guidtrail7BindingPB4Hash13hash__combine(_x_441, _x_442) {
  _M0IPC16string6StringPB4Hash13hash__combine(_x_441.source, _x_442);
  _M0IPC14bool4BoolPB4Hash13hash__combine(_x_441.metadata, _x_442);
  _M0IPC16string6StringPB4Hash13hash__combine(_x_441.owner, _x_442);
  _M0IPC16string6StringPB4Hash13hash__combine(_x_441.guid, _x_442);
  _M0IPC16string6StringPB4Hash13hash__combine(_x_441.file_id, _x_442);
}
function _M0IP28DaliBerr9guidtrail4LinkPC14json8FromJson10from__json(_x_416, _x_417) {
  let _de_owner_421 = undefined;
  let _de_line_420 = undefined;
  let _de_guid_419 = undefined;
  let _de_file_id_418 = undefined;
  if (_x_416.$tag === 6) {
    const _Object = _x_416;
    const __map = _Object._0;
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(__map, "line");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const __v = _Some;
      const _p = "line";
      const _bind$2 = _M0IPC13int3IntPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_417, _p));
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _de_line_420 = _tmp;
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "guid");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const __v = _Some;
      const _p = "guid";
      const _bind$3 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_417, _p));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _de_guid_419 = _tmp;
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "file_id");
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const __v = _Some;
      const _p = "file_id";
      const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_417, _p));
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      _de_file_id_418 = _tmp;
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "owner");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const __v = _Some;
      const _p = "owner";
      const _bind$5 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_417, _p));
      let _tmp;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp = _ok._0;
      } else {
        return _bind$5;
      }
      _de_owner_421 = _tmp;
    }
  } else {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_417, "Expected object to deserialize Link"));
  }
  const _bind = _de_owner_421;
  let _de_owner_421$2;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_417, "Missing field owner"));
  } else {
    const _Some = _bind;
    _de_owner_421$2 = _Some;
  }
  const _bind$2 = _de_line_420;
  let _de_line_420$2;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_417, "Missing field line"));
  } else {
    const _Some = _bind$2;
    _de_line_420$2 = _Some;
  }
  const _bind$3 = _de_guid_419;
  let _de_guid_419$2;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_417, "Missing field guid"));
  } else {
    const _Some = _bind$3;
    _de_guid_419$2 = _Some;
  }
  const _bind$4 = _de_file_id_418;
  let _de_file_id_418$2;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_417, "Missing field file_id"));
  } else {
    const _Some = _bind$4;
    _de_file_id_418$2 = _Some;
  }
  return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4LinkRPC14json15JsonDecodeErrorE2Ok(new _M0TP28DaliBerr9guidtrail4Link(_de_line_420$2, _de_guid_419$2, _de_file_id_418$2, _de_owner_421$2));
}
function _M0IP28DaliBerr9guidtrail4LinkPC14json6ToJson8to__json(_x_413) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", _M0IPC13int3IntPC14json6ToJson8to__json(_x_413.line));
  const _p = _x_413.guid;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "guid", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_413.file_id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "file_id", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_413.owner;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "owner", new _M0DTPC14json4Json6String(_p$3));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail4FactPC14json8FromJson10from__json(_x_373, _x_374) {
  let _de_status_381 = undefined;
  let _de_path_380 = undefined;
  let _de_links_379 = undefined;
  let _de_kind_378 = undefined;
  let _de_guid_377 = undefined;
  let _de_folder_376 = -1;
  let _de_anchors_375 = undefined;
  if (_x_373.$tag === 6) {
    const _Object = _x_373;
    const __map = _Object._0;
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(__map, "path");
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const __v = _Some;
      const _p = "path";
      const _bind$2 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _de_path_380 = _tmp;
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "kind");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const __v = _Some;
      const _p = "kind";
      const _bind$3 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _de_kind_378 = _tmp;
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "guid");
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const __v = _Some;
      const _p = "guid";
      const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      _de_guid_377 = _tmp;
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "folder");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const __v = _Some;
      const _p = "folder";
      const _bind$5 = _M0IPC14bool4BoolPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp = _ok._0;
      } else {
        return _bind$5;
      }
      _de_folder_376 = _tmp;
    }
    const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "anchors");
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const __v = _Some;
      const _p = "anchors";
      const _bind$6 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp = _ok._0;
      } else {
        return _bind$6;
      }
      _de_anchors_375 = _tmp;
    }
    const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "links");
    if (_bind$6 === undefined) {
    } else {
      const _Some = _bind$6;
      const __v = _Some;
      const _p = "links";
      const _bind$7 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP28DaliBerr9guidtrail4LinkE(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp = _ok._0;
      } else {
        return _bind$7;
      }
      _de_links_379 = _tmp;
    }
    const _bind$7 = _M0MPB3Map3getGsRPC14json4JsonE(__map, "status");
    if (_bind$7 === undefined) {
    } else {
      const _Some = _bind$7;
      const __v = _Some;
      const _p = "status";
      const _bind$8 = _M0IPC16string6StringPC14json8FromJson10from__json(__v, new _M0DTPC14json13DecodeContext3Key(_x_374, _p));
      let _tmp;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp = _ok._0;
      } else {
        return _bind$8;
      }
      _de_status_381 = _tmp;
    }
  } else {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Expected object to deserialize Fact"));
  }
  const _bind = _de_status_381;
  let _de_status_381$2;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field status"));
  } else {
    const _Some = _bind;
    _de_status_381$2 = _Some;
  }
  const _bind$2 = _de_path_380;
  let _de_path_380$2;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field path"));
  } else {
    const _Some = _bind$2;
    _de_path_380$2 = _Some;
  }
  const _bind$3 = _de_links_379;
  let _de_links_379$2;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field links"));
  } else {
    const _Some = _bind$3;
    _de_links_379$2 = _Some;
  }
  const _bind$4 = _de_kind_378;
  let _de_kind_378$2;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field kind"));
  } else {
    const _Some = _bind$4;
    _de_kind_378$2 = _Some;
  }
  const _bind$5 = _de_guid_377;
  let _de_guid_377$2;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field guid"));
  } else {
    const _Some = _bind$5;
    _de_guid_377$2 = _Some;
  }
  const _bind$6 = _de_folder_376;
  let _de_folder_376$2;
  if (_bind$6 === -1) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field folder"));
  } else {
    _de_folder_376$2 = _bind$6;
  }
  const _bind$7 = _de_anchors_375;
  let _de_anchors_375$2;
  if (_bind$7 === undefined) {
    return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_374, "Missing field anchors"));
  } else {
    const _Some = _bind$7;
    _de_anchors_375$2 = _Some;
  }
  return new _M0DTPC16result6ResultGRP28DaliBerr9guidtrail4FactRPC14json15JsonDecodeErrorE2Ok(new _M0TP28DaliBerr9guidtrail4Fact(_de_path_380$2, _de_kind_378$2, _de_guid_377$2, _de_folder_376$2, _de_anchors_375$2, _de_links_379$2, _de_status_381$2));
}
function _M0IP28DaliBerr9guidtrail4FactPC14json6ToJson8to__json(_x_370) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_370.path;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "path", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_370.kind;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "kind", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_370.guid;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "guid", new _M0DTPC14json4Json6String(_p$3));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "folder", _M0IPC14bool4BoolPC14json6ToJson8to__json(_x_370.folder));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "anchors", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_370.anchors));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "links", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail4LinkE(_x_370.links));
  const _p$4 = _x_370.status;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "status", new _M0DTPC14json4Json6String(_p$4));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail6ReportPC14json6ToJson8to__json(_x_367) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_367.schema;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "schema", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "compared", _M0IPC14bool4BoolPC14json6ToJson8to__json(_x_367.compared));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "summary", _M0IP28DaliBerr9guidtrail7SummaryPC14json6ToJson8to__json(_x_367.summary));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "findings", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail5EventE(_x_367.findings));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "unknown", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail7OutsideE(_x_367.unknown));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "checks", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP28DaliBerr9guidtrail5CheckE(_x_367.checks));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP28DaliBerr9guidtrail7OutsidePC14json6ToJson8to__json(_x_364) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_364.guid;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "guid", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "site", _M0IP28DaliBerr9guidtrail4SitePC14json6ToJson8to__json(_x_364.site));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "uses", _M0IPC13int3IntPC14json6ToJson8to__json(_x_364.uses));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP28DaliBerr9guidtrail17opaque__container(path) {
  let _bind_buf = [".bundle", ".framework", ".plugin", ".xcframework"];
  let _bind_len = 4;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const ext = _bind$2[_];
      if (_M0MPC16string6String11has__suffix(path, new _M0TPC16string10StringView(ext, 0, ext.length))) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP28DaliBerr9guidtrail10file__kind(path) {
  if (!_M0MPC16string6String11has__prefix(path, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4374) || _M0MPC16string6String8contains(path, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4375)) {
    return "invalid";
  }
  const key = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__suffix(path, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4376), new _M0TPC16string10StringView(path, 0, path.length));
  let last = "";
  let streaming = false;
  const _bind = path.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = path.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = path.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_M0MPC14char4Char18is__ascii__control(_decoded_char)) {
        return "invalid";
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const _it = _M0MPC16string10StringView5split(key, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4377);
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPB3MapGsbEEE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _part = _Some;
      if ((_part.end - _part.start | 0) === 0 || (_M0IPC16string10StringViewPB2Eq5equal(_part, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4378) || _M0IPC16string10StringViewPB2Eq5equal(_part, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4379))) {
        return "invalid";
      }
      if (_M0FP28DaliBerr9guidtrail17opaque__container(last)) {
        return "ignore";
      }
      last = _M0MPC16string6String9to__lower(_M0MPC16string10StringView9to__owned(_part));
      if (_M0MPC16string10StringView11has__prefix(_part, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4380) && !streaming || (_M0MPC16string10StringView11has__suffix(_part, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4381) || (last === "cvs" || _M0MPC16string6String11has__suffix(last, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4382)))) {
        return "ignore";
      }
      if (last === "streamingassets") {
        streaming = true;
      }
      continue;
    }
  }
  if (_M0MPC16string6String11has__suffix(path, _M0FP28DaliBerr9guidtrail10file__kindN6recordS4383)) {
    return "meta";
  }
  let _bind_buf = [".unity", ".prefab", ".mat", ".asset", ".anim", ".controller", ".overridecontroller", ".playable", ".mask", ".terrainlayer", ".mixer", ".fontsettings", ".guiskin", ".spriteatlas", ".preset", ".rendertexture", ".physicsmaterial2d", ".physicmaterial", ".lighting", ".shadervariants"];
  let _bind_len = 20;
  const _bind$2 = _bind_len;
  const _bind$3 = _bind_buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const ext = _bind$3[_];
      if (_M0MPC16string6String11has__suffix(last, new _M0TPC16string10StringView(ext, 0, ext.length))) {
        return "yaml";
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return "name";
}
function _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, status) {
  return new _M0TP28DaliBerr9guidtrail4Fact(path, kind, "", false, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGRP28DaliBerr9guidtrail4LinkE([], 0), status);
}
function _M0FP28DaliBerr9guidtrail14block__pointer() {
  return new _M0TP28DaliBerr9guidtrail12BlockPointer(-1, -1, 0, "", "", false, false, false);
}
function _M0FP28DaliBerr9guidtrail7decimal(v) {
  const neg = _M0MPC16string10StringView11has__prefix(v, _M0FP28DaliBerr9guidtrail7decimalN6recordS4411);
  const digits = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(v, _M0FP28DaliBerr9guidtrail7decimalN6recordS4412), v);
  if ((digits.end - digits.start | 0) === 0 || (digits.end - digits.start | 0) > 19) {
    return undefined;
  }
  const _bind = digits.str;
  const _bind$2 = digits.start;
  const _bind$3 = digits.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (!_M0MPC14char4Char16is__ascii__digit(_decoded_char)) {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const n = _M0MPC16string10StringView19trim__start_2einner(digits, _M0FP28DaliBerr9guidtrail7decimalN6recordS4413);
  if ((n.end - n.start | 0) === 0) {
    return _M0FP28DaliBerr9guidtrail7decimalN6constrS4414;
  }
  const raw = _M0MPC16string10StringView9to__owned(n);
  if (raw.length === 19 && _M0IP016_24default__implPB7Compare2gtGsE(raw, neg ? "9223372036854775808" : "9223372036854775807")) {
    return undefined;
  }
  return neg ? `-${raw}` : raw;
}
function _M0FP28DaliBerr9guidtrail10header__id(line) {
  if (_M0MPC16string10StringView11has__prefix(line, _M0FP28DaliBerr9guidtrail10header__idN6recordS4430)) {
    const _bind = _M0MPC16string10StringView5after(line, _M0FP28DaliBerr9guidtrail10header__idN6recordS4431);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _ident = _Some;
      const value = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView6before(_ident, _M0FP28DaliBerr9guidtrail10header__idN6recordS4432), _ident);
      return _M0FP28DaliBerr9guidtrail7decimal(value);
    }
  } else {
    return undefined;
  }
}
function _M0FP28DaliBerr9guidtrail15normalize__guid(v) {
  if ((v.end - v.start | 0) !== 32) {
    return undefined;
  }
  const _bind = v.str;
  const _bind$2 = v.start;
  const _bind$3 = v.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (!(_M0MPC14char4Char16is__ascii__digit(_decoded_char) || (_decoded_char >= 97 && _decoded_char <= 102 || _decoded_char >= 65 && _decoded_char <= 70))) {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC16string6String9to__lower(_M0MPC16string10StringView9to__owned(v));
}
function _M0FP28DaliBerr9guidtrail6reader() {
  return new _M0TP28DaliBerr9guidtrail6Reader(new _M0TPB5ArrayGRP28DaliBerr9guidtrail4LinkE([], 0), "", -1, 32, false, 0, 0, 0, false, false, _M0MPB13StringBuilder21StringBuilder_2einner(8));
}
function _M0MP28DaliBerr9guidtrail12BlockPointer6finish(b, r) {
  if (b.id_line > 0) {
    let _tmp;
    if (b.invalid) {
      _tmp = true;
    } else {
      const _p = b.file_id;
      _tmp = _p === "";
    }
    if (_tmp) {
      r.partial = true;
    } else {
      let _tmp$2;
      const _p = b.file_id;
      const _p$2 = "0";
      if (!(_p === _p$2)) {
        const _p$3 = b.guid;
        _tmp$2 = !(_p$3 === "00000000000000000000000000000000");
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _tmp$3 = r.refs;
        const _bind = b.id_line;
        const _bind$2 = b.file_id;
        const _bind$3 = b.guid;
        const _bind$4 = r.owner;
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(_tmp$3, new _M0TP28DaliBerr9guidtrail4Link(_bind, _bind$3, _bind$2, _bind$4));
      }
    }
  }
  b.id_line = 0;
  b.column = -1;
  b.file_id = "";
  b.guid = "";
  b.has_type = false;
  b.has_guid = false;
  b.invalid = false;
}
function _M0MP28DaliBerr9guidtrail12BlockPointer4take(b, key, value, number) {
  _L: {
    if ((key.end - key.start | 0) === 6) {
      const _x = key.str.charCodeAt(key.start);
      if (_x === 102) {
        const _x$2 = key.str.charCodeAt(key.start + 1 | 0);
        if (_x$2 === 105) {
          const _x$3 = key.str.charCodeAt(key.start + 2 | 0);
          if (_x$3 === 108) {
            const _x$4 = key.str.charCodeAt(key.start + 3 | 0);
            if (_x$4 === 101) {
              const _x$5 = key.str.charCodeAt(key.start + 4 | 0);
              if (_x$5 === 73) {
                const _x$6 = key.str.charCodeAt(key.start + 5 | 0);
                if (_x$6 === 68) {
                  if (b.id_line === 0) {
                    b.id_line = number;
                    b.file_id = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0FP28DaliBerr9guidtrail7decimal(value), "");
                    return;
                  } else {
                    break _L;
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    } else {
      if ((key.end - key.start | 0) === 4) {
        const _x = key.str.charCodeAt(key.start);
        switch (_x) {
          case 103: {
            const _x$2 = key.str.charCodeAt(key.start + 1 | 0);
            if (_x$2 === 117) {
              const _x$3 = key.str.charCodeAt(key.start + 2 | 0);
              if (_x$3 === 105) {
                const _x$4 = key.str.charCodeAt(key.start + 3 | 0);
                if (_x$4 === 100) {
                  if (!b.has_guid) {
                    b.has_guid = true;
                    const _bind = _M0FP28DaliBerr9guidtrail15normalize__guid(value);
                    if (_bind === undefined) {
                      b.invalid = true;
                      return;
                    } else {
                      const _Some = _bind;
                      const _id = _Some;
                      b.guid = _id;
                      return;
                    }
                  } else {
                    break _L;
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          case 116: {
            const _x$3 = key.str.charCodeAt(key.start + 1 | 0);
            if (_x$3 === 121) {
              const _x$4 = key.str.charCodeAt(key.start + 2 | 0);
              if (_x$4 === 112) {
                const _x$5 = key.str.charCodeAt(key.start + 3 | 0);
                if (_x$5 === 101) {
                  if (!b.has_type) {
                    b.has_type = true;
                    const _bind = _M0FP28DaliBerr9guidtrail7decimal(value);
                    if (_bind === undefined) {
                      b.invalid = true;
                      return;
                    } else {
                      return;
                    }
                  } else {
                    break _L;
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          default: {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
  }
  b.invalid = true;
}
function _M0MP28DaliBerr9guidtrail12BlockPointer4step(b, r, line, clean, number) {
  if (_M0MPC16string10StringView11has__prefix(clean, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4478)) {
    return undefined;
  }
  const indent = (line.end - line.start | 0) - (clean.end - clean.start | 0) | 0;
  const item = _M0IPC16string10StringViewPB2Eq5equal(clean, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4479) || _M0MPC16string10StringView11has__prefix(clean, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4480);
  const content = item ? _M0MPC16string10StringView11trim__start(_M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(clean, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4481), clean), undefined) : clean;
  const eligible = item || b.parent >= 0 && indent > b.parent;
  b.parent = -1;
  if (b.column >= 0 && (indent !== b.column || item)) {
    if (indent > b.column) {
      b.invalid = true;
    }
    _M0MP28DaliBerr9guidtrail12BlockPointer6finish(b, r);
  }
  const column = (line.end - line.start | 0) - (content.end - content.start | 0) | 0;
  if (item && ((content.end - content.start | 0) === 0 || _M0MPC16string10StringView11has__prefix(content, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4482))) {
    b.parent = indent;
    return undefined;
  }
  const _bind = _M0MPC16string10StringView11split__once(content, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4483);
  if (_bind === undefined) {
    if (b.column >= 0) {
      b.invalid = true;
      _M0MP28DaliBerr9guidtrail12BlockPointer6finish(b, r);
    }
    return;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _name = _x._0;
    const _suffix = _x._1;
    const key = _M0MPC16string10StringView9trim__end(_name, undefined);
    const value = _M0MPC16string10StringView4trim(_M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView6before(_suffix, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4484), _suffix), undefined);
    const pointer_key = _M0IPC16string10StringViewPB2Eq5equal(key, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4485) || (_M0IPC16string10StringViewPB2Eq5equal(key, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4486) || _M0IPC16string10StringViewPB2Eq5equal(key, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4487));
    if (b.column >= 0) {
      if (pointer_key) {
        _M0MP28DaliBerr9guidtrail12BlockPointer4take(b, key, value, number);
        return undefined;
      }
      b.invalid = true;
      _M0MP28DaliBerr9guidtrail12BlockPointer6finish(b, r);
    }
    if ((value.end - value.start | 0) === 0 && _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(key, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4488)) {
      b.parent = column;
      return;
    } else {
      if (pointer_key && eligible) {
        b.column = column;
        _M0MP28DaliBerr9guidtrail12BlockPointer4take(b, key, value, number);
        return;
      } else {
        if (_M0IPC16string10StringViewPB2Eq5equal(key, _M0MP28DaliBerr9guidtrail12BlockPointer4stepN6recordS4489)) {
          r.partial = true;
          return;
        } else {
          return;
        }
      }
    }
  }
}
function _M0MP28DaliBerr9guidtrail6Reader10close__map(r) {
  const _p = r.text;
  const payload = _p.val;
  if (!_M0MPC16string6String8contains(payload, _M0MP28DaliBerr9guidtrail6Reader10close__mapN6recordS4508)) {
    return undefined;
  }
  let file_id = "";
  let guid = "";
  let seen_type = false;
  let seen_id = false;
  let bad = false;
  const _it = _M0MPC16string6String5split(payload, _M0MP28DaliBerr9guidtrail6Reader10close__mapN6recordS4509);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPB3MapGsbEEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _term = _Some;
      const _p$2 = _M0MPC16string10StringView4trim(_term, undefined);
      if ((_p$2.end - _p$2.start | 0) === 0) {
        continue;
      }
      const _bind$2 = _M0MPC16string10StringView11split__once(_term, _M0MP28DaliBerr9guidtrail6Reader10close__mapN6recordS4510);
      if (_bind$2 === undefined) {
        bad = true;
        break;
      } else {
        const _Some$2 = _bind$2;
        const _x = _Some$2;
        const _key = _x._0;
        const _value = _x._1;
        const raw = _M0MPC16string10StringView4trim(_value, undefined);
        _L: {
          _L$2: {
            const _bind$3 = _M0MPC16string10StringView4trim(_key, undefined);
            if ((_bind$3.end - _bind$3.start | 0) === 6) {
              const _x$2 = _bind$3.str.charCodeAt(_bind$3.start);
              if (_x$2 === 102) {
                const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                if (_x$3 === 105) {
                  const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                  if (_x$4 === 108) {
                    const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                    if (_x$5 === 101) {
                      const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 4 | 0);
                      if (_x$6 === 73) {
                        const _x$7 = _bind$3.str.charCodeAt(_bind$3.start + 5 | 0);
                        if (_x$7 === 68) {
                          if (!seen_id) {
                            seen_id = true;
                            file_id = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0FP28DaliBerr9guidtrail7decimal(raw), "");
                          } else {
                            break _L$2;
                          }
                        } else {
                          break _L$2;
                        }
                      } else {
                        break _L$2;
                      }
                    } else {
                      break _L$2;
                    }
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            } else {
              if ((_bind$3.end - _bind$3.start | 0) === 4) {
                const _x$2 = _bind$3.str.charCodeAt(_bind$3.start);
                switch (_x$2) {
                  case 103: {
                    const _x$3 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                    if (_x$3 === 117) {
                      const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                      if (_x$4 === 105) {
                        const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                        if (_x$5 === 100) {
                          if (guid === "") {
                            guid = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0FP28DaliBerr9guidtrail15normalize__guid(raw), "?");
                          } else {
                            break _L$2;
                          }
                        } else {
                          break _L$2;
                        }
                      } else {
                        break _L$2;
                      }
                    } else {
                      break _L$2;
                    }
                    break;
                  }
                  case 116: {
                    const _x$4 = _bind$3.str.charCodeAt(_bind$3.start + 1 | 0);
                    if (_x$4 === 121) {
                      const _x$5 = _bind$3.str.charCodeAt(_bind$3.start + 2 | 0);
                      if (_x$5 === 112) {
                        const _x$6 = _bind$3.str.charCodeAt(_bind$3.start + 3 | 0);
                        if (_x$6 === 101) {
                          if (!seen_type) {
                            const _bind$4 = _M0FP28DaliBerr9guidtrail7decimal(raw);
                            if (_bind$4 === undefined) {
                              bad = true;
                            }
                            seen_type = true;
                          } else {
                            break _L$2;
                          }
                        } else {
                          break _L$2;
                        }
                      } else {
                        break _L$2;
                      }
                    } else {
                      break _L$2;
                    }
                    break;
                  }
                  default: {
                    break _L$2;
                  }
                }
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          bad = true;
        }
      }
      continue;
    }
  }
  if (file_id === "" || (guid === "?" || bad)) {
    r.partial = true;
    return undefined;
  }
  let _tmp;
  const _p$2 = file_id;
  const _p$3 = "0";
  if (!(_p$2 === _p$3)) {
    const _p$4 = guid;
    _tmp = !(_p$4 === "00000000000000000000000000000000");
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(r.refs, new _M0TP28DaliBerr9guidtrail4Link(r.start, guid, file_id, r.owner));
    return;
  } else {
    return;
  }
}
function _M0MP28DaliBerr9guidtrail6Reader4flow(r, line, number) {
  let previous = 32;
  let before = 32;
  let prefix = true;
  let scalar = false;
  const _bind = line.str;
  const _bind$2 = line.start;
  const _bind$3 = line.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _L$2: {
        if (r.quote !== 32) {
          if (r.escaped) {
            r.escaped = false;
          } else {
            if (_decoded_char === 92 && r.quote === 34) {
              r.escaped = true;
            } else {
              if (_decoded_char === r.quote) {
                r.quote = 32;
              }
            }
          }
          previous = _decoded_char;
          before = _decoded_char;
          prefix = false;
          break _L$2;
        }
        if (_decoded_char === 35 && _M0MPC14char4Char21is__ascii__whitespace(previous)) {
          break;
        }
        if (_M0MPC14char4Char21is__ascii__whitespace(_decoded_char)) {
          if (r.maybe && !_M0MPC14char4Char21is__ascii__whitespace(previous)) {
            _M0IPB13StringBuilderPB6Logger11write__char(r.text, 32);
          }
          previous = _decoded_char;
          break _L$2;
        }
        const value_start = prefix || (before === 58 || (before === 91 || (before === 44 || before === 45 && _M0MPC14char4Char21is__ascii__whitespace(previous))));
        if ((_decoded_char === 34 || _decoded_char === 39) && value_start) {
          r.quote = _decoded_char;
          if (r.depth > 0) {
            const _p = r.text;
            if (_M0MPC16string6String8contains(_p.val, _M0MP28DaliBerr9guidtrail6Reader4flowN6recordS4545)) {
              r.partial = true;
            }
            r.maybe = false;
          }
        } else {
          if (_decoded_char === 123) {
            if (r.depth === 0 && !value_start) {
              break;
            }
            r.depth = r.depth + 1 | 0;
            r.maybe = true;
            const _p = r.text;
            _p.val = "";
            r.length = 0;
            r.start = number;
          } else {
            if (_decoded_char === 125 && r.depth > 0) {
              if (r.maybe) {
                _M0MP28DaliBerr9guidtrail6Reader10close__map(r);
              }
              r.depth = r.depth - 1 | 0;
              r.maybe = false;
            } else {
              if (r.maybe) {
                r.length = r.length + 1 | 0;
                if (r.length > 1024) {
                  r.partial = true;
                  r.maybe = false;
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(r.text, _decoded_char);
                }
              } else {
                if (r.depth === 0 && ((_decoded_char === 124 || _decoded_char === 62) && before === 58)) {
                  scalar = true;
                }
              }
            }
          }
        }
        before = _decoded_char;
        previous = _decoded_char;
        prefix = false;
        break _L$2;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (r.maybe) {
    _M0IPB13StringBuilderPB6Logger11write__char(r.text, 32);
    if ((number - r.start | 0) > 12) {
      r.partial = true;
      r.maybe = false;
    }
  }
  if (scalar) {
    const _tmp$2 = line.end - line.start | 0;
    const _bind$4 = _M0MPC16string10StringView11trim__start(line, undefined);
    r.indent = _tmp$2 - (_bind$4.end - _bind$4.start | 0) | 0;
    return;
  } else {
    return;
  }
}
function _M0FP28DaliBerr9guidtrail11parse__file(path, source, state) {
  const kind = _M0FP28DaliBerr9guidtrail10file__kind(path);
  const _p = "";
  if (!(state === _p)) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, state);
  }
  let _tmp;
  const _p$2 = "meta";
  if (!(kind === _p$2)) {
    const _p$3 = "yaml";
    _tmp = !(kind === _p$3);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "");
  }
  if (_M0MPC16string6String11has__prefix(source, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4566)) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "lfs");
  }
  if (_M0MPC16string6String8contains(source, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4567)) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "binary");
  }
  const root = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__prefix(source, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4568), new _M0TPC16string10StringView(source, 0, source.length));
  if (kind === "yaml" && !(_M0MPC16string10StringView11has__prefix(root, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4569) || _M0MPC16string10StringView11has__prefix(root, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4570))) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "unsupported");
  }
  const r = _M0FP28DaliBerr9guidtrail6reader();
  const block = _M0FP28DaliBerr9guidtrail14block__pointer();
  const anchors = new _M0TPB5ArrayGsE([], 0);
  const _bind = [];
  const index = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  let id = "";
  let declarations = 0;
  let folder = false;
  let number = 0;
  let conflict = false;
  const _it = _M0MPC16string10StringView5split(root, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4571);
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPB3MapGsbEEE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _raw = _Some;
      number = number + 1 | 0;
      const line = _M0MPC16string10StringView9trim__end(_raw, undefined);
      if ((line.end - line.start | 0) === 0) {
        continue;
      }
      const clean = _M0MPC16string10StringView11trim__start(line, undefined);
      if (r.indent >= 0) {
        if (((line.end - line.start | 0) - (clean.end - clean.start | 0) | 0) > r.indent) {
          continue;
        }
        r.indent = -1;
      }
      if (_M0MPC16string10StringView11has__prefix(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4572) || (_M0MPC16string10StringView11has__prefix(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4573) || _M0IPC16string10StringViewPB2Eq5equal(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4574))) {
        conflict = true;
      }
      if (r.quote === 32 && r.depth === 0) {
        _M0MP28DaliBerr9guidtrail12BlockPointer4step(block, r, line, clean, number);
        if (kind === "meta") {
          const _bind$3 = _M0MPC16string10StringView13strip__prefix(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4575);
          if (_bind$3 === undefined) {
          } else {
            const _Some$2 = _bind$3;
            const _value = _Some$2;
            declarations = declarations + 1 | 0;
            const token = _M0MPC16string10StringView4trim(_M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView6before(_value, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4576), _value), undefined);
            id = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0FP28DaliBerr9guidtrail15normalize__guid(token), "");
            continue;
          }
          const _bind$4 = _M0MPC16string10StringView13strip__prefix(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4577);
          if (_bind$4 === undefined) {
          } else {
            const _Some$2 = _bind$4;
            const _value = _Some$2;
            folder = _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView4trim(_value, undefined), _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4578);
            continue;
          }
        }
        if (_M0MPC16string10StringView11has__prefix(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4579)) {
          _L: {
            _L$2: {
              const _bind$3 = _M0FP28DaliBerr9guidtrail10header__id(line);
              if (_bind$3 === undefined) {
                break _L$2;
              } else {
                const _Some$2 = _bind$3;
                const _anchor = _Some$2;
                let _tmp$2;
                const _p$3 = "0";
                if (!(_anchor === _p$3)) {
                  _tmp$2 = !_M0MPB3Map8containsGsbE(index, _anchor);
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(anchors, _anchor);
                  r.owner = _anchor;
                  _M0MPB3Map3setGsbE(index, _anchor, true);
                } else {
                  break _L$2;
                }
              }
              break _L;
            }
            r.partial = true;
          }
          continue;
        }
        if (!(_M0MPC16string10StringView8contains(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4580) || (_M0MPC16string10StringView8contains(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4581) || (_M0MPC16string10StringView8contains(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4582) || (_M0MPC16string10StringView8contains(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4583) || _M0MPC16string10StringView8contains(line, _M0FP28DaliBerr9guidtrail11parse__fileN6recordS4584)))))) {
          continue;
        }
      }
      _M0MP28DaliBerr9guidtrail6Reader4flow(r, line, number);
      continue;
    }
  }
  _M0MP28DaliBerr9guidtrail12BlockPointer6finish(block, r);
  if (conflict) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "conflict");
  }
  let _tmp$2;
  if (kind === "meta") {
    let _tmp$3;
    if (declarations !== 1) {
      _tmp$3 = true;
    } else {
      let _tmp$4;
      if (id === "") {
        _tmp$4 = true;
      } else {
        const _p$3 = id;
        _tmp$4 = _p$3 === "00000000000000000000000000000000";
      }
      _tmp$3 = _tmp$4;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "bad-meta");
  }
  if (kind === "yaml" && anchors.len === 0) {
    return _M0FP28DaliBerr9guidtrail13blank_2einner(path, kind, "unsupported");
  }
  const status = r.partial || (r.quote !== 32 || r.depth !== 0) ? "partial" : "";
  return new _M0TP28DaliBerr9guidtrail4Fact(path, kind, id, folder, anchors, r.refs, status);
}
function _M0FP28DaliBerr9guidtrail13event_2einner(level, code, file, line, guid, file_id, owner, previous, related, detail) {
  return new _M0TP28DaliBerr9guidtrail5Event(level, code, file, line, guid, file_id, owner, previous, related, detail, new _M0TPB5ArrayGRP28DaliBerr9guidtrail4SiteE([], 0));
}
function _M0FP28DaliBerr9guidtrail5event(level, code, file, line$46$opt, guid$46$opt, file_id$46$opt, owner$46$opt, previous$46$opt, related$46$opt, detail$46$opt) {
  let line;
  if (line$46$opt === undefined) {
    line = 0;
  } else {
    const _Some = line$46$opt;
    line = _Some;
  }
  let guid;
  if (guid$46$opt === undefined) {
    guid = "";
  } else {
    const _Some = guid$46$opt;
    guid = _Some;
  }
  let file_id;
  if (file_id$46$opt === undefined) {
    file_id = "";
  } else {
    const _Some = file_id$46$opt;
    file_id = _Some;
  }
  let owner;
  if (owner$46$opt === undefined) {
    owner = "";
  } else {
    const _Some = owner$46$opt;
    owner = _Some;
  }
  let previous;
  if (previous$46$opt === undefined) {
    previous = "";
  } else {
    const _Some = previous$46$opt;
    previous = _Some;
  }
  let related;
  if (related$46$opt === undefined) {
    related = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = related$46$opt;
    related = _Some;
  }
  let detail;
  if (detail$46$opt === undefined) {
    detail = "";
  } else {
    const _Some = detail$46$opt;
    detail = _Some;
  }
  return _M0FP28DaliBerr9guidtrail13event_2einner(level, code, file, line, guid, file_id, owner, previous, related, detail);
}
function _M0FP28DaliBerr9guidtrail4stem(path) {
  const _bind = _M0MPC16string6String13strip__suffix(path, _M0FP28DaliBerr9guidtrail4stemN6recordS4653);
  if (_bind === undefined) {
    return path;
  } else {
    const _Some = _bind;
    const _p = _Some;
    return _M0MPC16string10StringView9to__owned(_p);
  }
}
function _M0FP28DaliBerr9guidtrail7catalog(rows, notes) {
  const _tmp = new _M0TPB5ArrayGRP28DaliBerr9guidtrail4FactE([], 0);
  const _bind = [];
  const _tmp$2 = _M0MPB3Map3MapGsRP28DaliBerr9guidtrail4FactE(new _M0TPB9ArrayViewGUsRP28DaliBerr9guidtrail4FactEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const _tmp$3 = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$2, 0, 0), undefined);
  const _bind$3 = [];
  const _tmp$4 = _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(_bind$3, 0, 0), undefined);
  const _bind$4 = [];
  const c = new _M0TP28DaliBerr9guidtrail7Catalog(_tmp, _tmp$2, _tmp$3, _tmp$4, _M0MPB3Map3MapGsRPB3MapGsbEE(new _M0TPB9ArrayViewGUsRPB3MapGsbEEE(_bind$4, 0, 0), undefined), false, 0, 0, 0);
  const _bind$5 = [];
  const folded = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined);
  const _bind$6 = [];
  const dirs = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$6, 0, 0), undefined);
  _M0MPC15array5Array13sort__by__keyGRP28DaliBerr9guidtrail4FactsE(rows, (row) => row.path);
  const _bind$7 = rows.len;
  const _bind$8 = rows.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$7) {
      const row = _bind$8[_];
      _L: {
        const path = row.path;
        if (row.kind === "ignore") {
          c.ignored = c.ignored + 1 | 0;
          break _L;
        }
        if (row.kind === "invalid" || _M0MPB3Map8containsGsRP28DaliBerr9guidtrail4FactE(c.files, path)) {
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail5event("error", "invalid-input", path, undefined, undefined, undefined, undefined, undefined, undefined, undefined));
          c.meta_gap = true;
          break _L;
        }
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(c.entries, row);
        _M0MPB3Map3setGsRP28DaliBerr9guidtrail4FactE(c.files, path, row);
        const _p = row.kind;
        const _p$2 = "meta";
        if (!(_p === _p$2)) {
          c.asset_count = c.asset_count + 1 | 0;
        }
        const lower = _M0MPC16string6String9to__lower(path);
        const _bind$9 = _M0MPB3Map3getGssE(folded, lower);
        if (_bind$9 === undefined) {
          _M0MPB3Map3setGssE(folded, lower, path);
        } else {
          const _Some = _bind$9;
          const _other = _Some;
          const _p$3 = row.kind;
          const _p$4 = "meta";
          if (!(_p$3 === _p$4)) {
            _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail13event_2einner("error", "path-collision", path, 0, "", "", "", "", new _M0TPB5ArrayGsE([_other], 1), ""));
          }
        }
        let parent = path;
        while (true) {
          const _bind$10 = _M0MPC16string6String9rev__find(parent, _M0FP28DaliBerr9guidtrail7catalogN6recordS4658);
          if (_bind$10 === undefined) {
            break;
          } else {
            const _Some = _bind$10;
            const _i = _Some;
            const _bind$11 = parent;
            const _bind$12 = _bind$11.length;
            const _bind$13 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$11, 0, 0, _bind$12, _i);
            parent = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind$11, 0, _bind$13));
            if (parent === "Assets" || _M0MPB3Map8containsGsbE(dirs, parent)) {
              break;
            }
            _M0MPB3Map3setGsbE(dirs, parent, true);
            continue;
          }
        }
        const _p$3 = row.status;
        const _p$4 = "";
        if (!(_p$3 === _p$4)) {
          const hard = row.status === "bad-meta" || row.status === "conflict";
          const code = hard ? row.status : "coverage";
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail5event(hard ? "error" : "warning", code, path, undefined, undefined, undefined, undefined, undefined, undefined, row.status));
          c.incomplete = c.incomplete + 1 | 0;
          if (row.kind === "meta" && row.guid === "") {
            c.meta_gap = true;
          }
        }
        if (row.kind === "yaml" && row.status === "") {
          const _bind$10 = [];
          const anchors = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$10, 0, 0), undefined);
          const _bind$11 = row.anchors;
          const _bind$12 = _bind$11.len;
          const _bind$13 = _bind$11.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$12) {
              const item = _bind$13[_$2];
              _M0MPB3Map3setGsbE(anchors, item, true);
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPB3Map3setGsRPB3MapGsbEE(c.objects, path, anchors);
        }
        break _L;
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$9 = c.entries;
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$10) {
      const row = _bind$11[_];
      _L: {
        const path = row.path;
        const _p = row.kind;
        const _p$2 = "meta";
        if (!(_p === _p$2)) {
          if (!_M0MPB3Map8containsGsRP28DaliBerr9guidtrail4FactE(c.files, `${path}.meta`)) {
            _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail5event("error", "missing-meta", path, undefined, undefined, undefined, undefined, undefined, undefined, undefined));
          }
          break _L;
        }
        const target = _M0FP28DaliBerr9guidtrail4stem(path);
        if (row.guid === "") {
          break _L;
        }
        if (row.folder && _M0MPB3Map8containsGsRP28DaliBerr9guidtrail4FactE(c.files, target)) {
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail5event("error", "folder-mismatch", path, undefined, row.guid, undefined, undefined, undefined, undefined, undefined));
          break _L;
        }
        if (!row.folder && (!_M0MPB3Map8containsGsRP28DaliBerr9guidtrail4FactE(c.files, target) && !_M0MPB3Map8containsGsbE(dirs, target))) {
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail5event("warning", "orphan-meta", path, undefined, row.guid, undefined, undefined, undefined, undefined, undefined));
          break _L;
        }
        _M0MPB3Map3setGssE(c.by_path, target, row.guid);
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(_M0MPB3Map13get__or__initGsRPB5ArrayGsEE(c.by_guid, row.guid, () => new _M0TPB5ArrayGsE([], 0)), target);
        break _L;
      }
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _it = _M0MPB3Map5iter2GssE(c.by_guid);
  while (true) {
    const _bind$12 = _M0MPB5Iter24nextGssE(_it);
    if (_bind$12 === undefined) {
      break;
    } else {
      const _Some = _bind$12;
      const _x = _Some;
      const _id = _x._0;
      const _paths = _x._1;
      if (_paths.len > 1) {
        if (0 >= _paths.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(notes, _M0FP28DaliBerr9guidtrail13event_2einner("error", "duplicate-guid", _paths.buf[0], 0, _id, "", "", "", _paths, ""));
      }
      continue;
    }
  }
  return c;
}
function _M0FP28DaliBerr9guidtrail12check__group(group, incoming, scenes) {
  const _bind = [];
  const found = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const queue = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = group.members;
  if (0 >= _bind$2.len) {
    $panic();
  }
  let main = _bind$2.buf[0];
  let example = main;
  const _bind$3 = group.members;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const item = _bind$5[_];
      const file = _M0FP28DaliBerr9guidtrail4stem(item.file);
      if (!_M0MPB3Map8containsGsbE(found, file)) {
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(queue, file);
        _M0MPB3Map3setGsbE(found, file, true);
      }
      if (item.code === "duplicate-guid") {
        main = item;
      }
      if (item.line > 0 && example.line === 0) {
        example = item;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const direct = queue.len;
  let head = 0;
  while (true) {
    if (head < queue.len) {
      const _bind$6 = head;
      if (_bind$6 < 0 || _bind$6 >= queue.len) {
        $panic();
      }
      const file = queue.buf[_bind$6];
      head = head + 1 | 0;
      const _bind$7 = _M0MPB3Map3getGsRPB5ArrayGsEE(incoming, file);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _consumers = _Some;
        const _bind$8 = _consumers.len;
        const _bind$9 = _consumers.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$8) {
            const parent = _bind$9[_];
            if (!_M0MPB3Map8containsGsbE(found, parent)) {
              _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(queue, parent);
              _M0MPB3Map3setGsbE(found, parent, true);
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  const examples = new _M0TPB5ArrayGsE([], 0);
  let total = 0;
  const _bind$6 = scenes.len;
  const _bind$7 = scenes.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const scene = _bind$7[_];
      if (_M0MPB3Map8containsGsbE(found, scene)) {
        total = total + 1 | 0;
        if (examples.len < 4) {
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(examples, scene);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let target;
  _L: {
    _L$2: {
      const _bind$8 = main.code;
      switch (_bind$8) {
        case "lost-guid": {
          target = main.previous;
          break;
        }
        case "lost-object": {
          if (main.related.len > 0) {
            const _bind$9 = main.related;
            if (0 >= _bind$9.len) {
              $panic();
            }
            target = _bind$9.buf[0];
          } else {
            break _L$2;
          }
          break;
        }
        default: {
          break _L$2;
        }
      }
      break _L;
    }
    target = main.file;
  }
  let file_id;
  _L$2: {
    _L$3: {
      const _bind$8 = main.code;
      switch (_bind$8) {
        case "lost-object": {
          break _L$3;
        }
        case "lost-local": {
          break _L$3;
        }
        default: {
          file_id = "";
        }
      }
      break _L$2;
    }
    file_id = main.file_id;
  }
  return new _M0TP28DaliBerr9guidtrail5Check(main.code, target, main.guid, file_id, group.members.len, direct, total, examples, new _M0TP28DaliBerr9guidtrail4Site(example.file, example.line));
}
function _M0FP28DaliBerr9guidtrail10check__key(e) {
  _L: {
    const _bind = e.code;
    switch (_bind) {
      case "ambiguous-ref": {
        break _L;
      }
      case "duplicate-guid": {
        break _L;
      }
      case "lost-guid": {
        return `lost-guid/${e.guid}`;
      }
      case "lost-object": {
        return `lost-object/${e.guid}/${e.file_id}`;
      }
      case "lost-local": {
        return `lost-local/${e.file_id}/${e.file}`;
      }
      default: {
        return `${e.code}/${e.file}`;
      }
    }
  }
  return `duplicate-guid/${e.guid}`;
}
function _M0FP28DaliBerr9guidtrail13group__errors(items) {
  const _bind = [];
  const index = _M0MPB3Map3MapGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP28DaliBerr9guidtrail5EventEEE(_bind, 0, 0), undefined);
  const _bind$2 = items.len;
  const _bind$3 = items.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const item = _bind$3[_];
      if (item.level === "error") {
        const key = _M0FP28DaliBerr9guidtrail10check__key(item);
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(_M0MPB3Map13get__or__initGsRPB5ArrayGRP28DaliBerr9guidtrail5EventEE(index, key, () => new _M0TPB5ArrayGRP28DaliBerr9guidtrail5EventE([], 0)), item);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const groups = new _M0TPB5ArrayGRP28DaliBerr9guidtrail7ClusterE([], 0);
  const _it = _M0MPB3Map5iter2GssE(index);
  while (true) {
    const _bind$4 = _M0MPB5Iter24nextGssE(_it);
    if (_bind$4 === undefined) {
      break;
    } else {
      const _Some = _bind$4;
      const _x = _Some;
      const _key = _x._0;
      const _members = _x._1;
      _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(groups, new _M0TP28DaliBerr9guidtrail7Cluster(_key, _members));
      continue;
    }
  }
  _M0MPC15array5Array8sort__byGRP28DaliBerr9guidtrail5EventE(groups, (a, b) => {
    const by_size = $compare_int(b.members.len, a.members.len);
    return by_size !== 0 ? by_size : _M0IPC16string6StringPB7Compare7compare(a.key, b.key);
  });
  return groups;
}
function _M0FP28DaliBerr9guidtrail15reversed__edges(graph) {
  const _bind = [];
  const incoming = _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(_bind, 0, 0), undefined);
  const _it = _M0MPB3Map5iter2GssE(graph.edges);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGssE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _consumer = _x._0;
      const _outgoing = _x._1;
      const _bind$3 = [];
      const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
      const _bind$4 = _outgoing.len;
      const _bind$5 = _outgoing.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$4) {
          const edge = _bind$5[_];
          if (!_M0MPB3Map8containsGsbE(seen, edge.to)) {
            _M0MPB3Map3setGsbE(seen, edge.to, true);
            _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(_M0MPB3Map13get__or__initGsRPB5ArrayGsEE(incoming, edge.to, () => new _M0TPB5ArrayGsE([], 0)), _consumer);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
  }
  return incoming;
}
function _M0FP28DaliBerr9guidtrail10priorities(fresh, graph, items) {
  const groups = _M0FP28DaliBerr9guidtrail13group__errors(items);
  const checks = new _M0TPB5ArrayGRP28DaliBerr9guidtrail5CheckE([], 0);
  if (groups.len === 0) {
    return { _0: 0, _1: checks };
  }
  const incoming = _M0FP28DaliBerr9guidtrail15reversed__edges(graph);
  const scenes = new _M0TPB5ArrayGsE([], 0);
  const _bind = fresh.entries;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const file = _bind$3[_];
      if (_M0MPC16string6String11has__suffix(_M0MPC16string6String9to__lower(file.path), _M0FP28DaliBerr9guidtrail10prioritiesN6recordS4799)) {
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(scenes, file.path);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = groups.len;
  const _bind$5 = groups.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const group = _bind$5[_];
      if (checks.len >= 10) {
        break;
      }
      _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(checks, _M0FP28DaliBerr9guidtrail12check__group(group, incoming, scenes));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: groups.len, _1: checks };
}
function _M0FP28DaliBerr9guidtrail8priority(level) {
  switch (level) {
    case "error": {
      return 0;
    }
    case "warning": {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0FP28DaliBerr9guidtrail13trace__scenes(fresh, graph, issues) {
  const queue = new _M0TPB5ArrayGsE([], 0);
  const _bind = [];
  const parents = _M0MPB3Map3MapGsRP28DaliBerr9guidtrail6ParentE(new _M0TPB9ArrayViewGUsRP28DaliBerr9guidtrail6ParentEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const _bind$3 = fresh.entries;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const f = _bind$5[_];
      if (_M0MPC16string6String11has__suffix(_M0MPC16string6String9to__lower(f.path), _M0FP28DaliBerr9guidtrail13trace__scenesN6recordS4819)) {
        _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(queue, f.path);
        _M0MPB3Map3setGsbE(seen, f.path, true);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let head = 0;
  while (true) {
    if (head < queue.len) {
      const _bind$6 = head;
      if (_bind$6 < 0 || _bind$6 >= queue.len) {
        $panic();
      }
      const path = queue.buf[_bind$6];
      head = head + 1 | 0;
      const _bind$7 = _M0MPB3Map3getGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(graph.edges, path);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _edges = _Some;
        const _bind$8 = _edges.len;
        const _bind$9 = _edges.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$8) {
            const e = _bind$9[_];
            _L: {
              if (_M0MPB3Map8containsGsbE(seen, e.to)) {
                break _L;
              }
              _M0MPB3Map3setGsbE(seen, e.to, true);
              _M0MPB3Map3setGsRP28DaliBerr9guidtrail6ParentE(parents, e.to, new _M0TP28DaliBerr9guidtrail6Parent(path, e.site));
              _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(queue, e.to);
              break _L;
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = issues.len;
  const _bind$7 = issues.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const problem = _bind$7[_];
      let current = _M0FP28DaliBerr9guidtrail4stem(problem.file);
      while (true) {
        const _bind$8 = _M0MPB3Map3getGsRP28DaliBerr9guidtrail6ParentE(parents, current);
        if (_bind$8 === undefined) {
          break;
        } else {
          const _Some = _bind$8;
          const _p = _Some;
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(problem.via, _p.site);
          current = _p.from;
          if (problem.via.len === 8) {
            break;
          }
          continue;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP28DaliBerr9guidtrail14finish__review(before, review, compared) {
  const _after = review.scope;
  const _graph = review.graph;
  const _events = review.events;
  let errors = 0;
  let warnings = 0;
  let notes = 0;
  const _bind = _events.len;
  const _bind$2 = _events.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = _bind$2[_];
      const _bind$3 = e.level;
      switch (_bind$3) {
        case "error": {
          errors = errors + 1 | 0;
          break;
        }
        case "warning": {
          warnings = warnings + 1 | 0;
          break;
        }
        default: {
          notes = notes + 1 | 0;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP28DaliBerr9guidtrail5EventE(_events, (a, b) => _M0IPC15tuple6Tuple6PB7Compare7compareGisisssE({ _0: _M0FP28DaliBerr9guidtrail8priority(a.level), _1: a.file, _2: a.line, _3: a.code, _4: a.guid, _5: a.file_id }, { _0: _M0FP28DaliBerr9guidtrail8priority(b.level), _1: b.file, _2: b.line, _3: b.code, _4: b.guid, _5: b.file_id }));
  const _bind$3 = _M0FP28DaliBerr9guidtrail10priorities(_after, _graph, _events);
  const _group_count = _bind$3._0;
  const _checks = _bind$3._1;
  const findings = new _M0TPB5ArrayGRP28DaliBerr9guidtrail5EventE([], 0);
  const _bind$4 = _events.len;
  const _bind$5 = _events.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const e = _bind$5[_];
      if (findings.len >= 2000) {
        break;
      }
      _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(findings, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP28DaliBerr9guidtrail13trace__scenes(_after, _graph, findings);
  let object_count = 0;
  const _it = _M0MPB3Map5iter2GssE(_after.objects);
  while (true) {
    const _bind$6 = _M0MPB5Iter24nextGssE(_it);
    if (_bind$6 === undefined) {
      break;
    } else {
      const _Some = _bind$6;
      const _x = _Some;
      const _o = _x._1;
      object_count = object_count + _o.size | 0;
      continue;
    }
  }
  const _tmp$3 = _after.asset_count;
  const _p = _after.by_path;
  const _tmp$4 = _p.size;
  const _tmp$5 = object_count;
  const _tmp$6 = _graph.pointers;
  const _tmp$7 = _graph.in_scope;
  const _tmp$8 = _graph.checked_ids;
  const _tmp$9 = _graph.out_of_scope;
  const _p$2 = _graph.outside;
  const stats = new _M0TP28DaliBerr9guidtrail7Summary(_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _p$2.size, _after.ignored, _after.incomplete, before.incomplete, errors, warnings, notes, _events.len - findings.len | 0, _group_count);
  const outside = _M0MPB4Iter9to__arrayGRP28DaliBerr9guidtrail7OutsideE(_M0MPB3Map6valuesGsRP28DaliBerr9guidtrail7OutsideE(_graph.outside));
  _M0MPC15array5Array8sort__byGRP28DaliBerr9guidtrail5EventE(outside, (a, b) => a.uses !== b.uses ? $compare_int(b.uses, a.uses) : _M0IPC16string6StringPB7Compare7compare(a.guid, b.guid));
  const unknown = new _M0TPB5ArrayGRP28DaliBerr9guidtrail7OutsideE([], 0);
  const _bind$6 = outside.len;
  const _bind$7 = outside.buf;
  let _tmp$10 = 0;
  while (true) {
    const _ = _tmp$10;
    if (_ < _bind$6) {
      const o = _bind$7[_];
      if (unknown.len >= 25) {
        break;
      }
      _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(unknown, o);
      _tmp$10 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28DaliBerr9guidtrail6Report("guidtrail/v1", compared, stats, findings, unknown, _checks);
}
function _M0MP28DaliBerr9guidtrail7Catalog4solo(c, guid) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(c.by_guid, guid);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.len === 1) {
        const _path = _x.buf[0];
        return _path;
      } else {
        break _L;
      }
    }
  }
  return undefined;
}
function _M0FP28DaliBerr9guidtrail7changes(old, fresh, issues) {
  const _it = _M0MPB3Map5iter2GssE(fresh.by_path);
  while (true) {
    const _bind = _M0MPB5Iter24nextGssE(_it);
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _path = _x._0;
      const _id = _x._1;
      const _bind$2 = _M0MPB3Map3getGssE(old.by_path, _path);
      if (_bind$2 === undefined) {
      } else {
        const _Some$2 = _bind$2;
        const _before = _Some$2;
        if (!(_id === _before)) {
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(issues, _M0FP28DaliBerr9guidtrail5event("warning", "replaced-guid", _path, undefined, _id, undefined, undefined, _before, undefined, undefined));
        }
      }
      const _bind$3 = _M0MP28DaliBerr9guidtrail7Catalog4solo(fresh, _id);
      if (_bind$3 === undefined) {
      } else {
        const _bind$4 = _M0MP28DaliBerr9guidtrail7Catalog4solo(old, _id);
        if (_bind$4 === undefined) {
        } else {
          const _Some$2 = _bind$4;
          const _from = _Some$2;
          if (!(_from === _path)) {
            const case_only = _M0MPC16string6String9to__lower(_from) === _M0MPC16string6String9to__lower(_path);
            _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(issues, _M0FP28DaliBerr9guidtrail5event(case_only ? "warning" : "info", case_only ? "case-move" : "moved", _path, undefined, _id, undefined, undefined, _from, undefined, undefined));
          }
        }
      }
      continue;
    }
  }
}
function _M0FP28DaliBerr9guidtrail7at__ref(level, code, f, x, previous, related) {
  return _M0FP28DaliBerr9guidtrail13event_2einner(level, code, f.path, x.line, x.guid, x.file_id, x.owner, previous, related, "");
}
function _M0FP28DaliBerr9guidtrail10first__six(paths) {
  if (paths.len <= 6) {
    return paths;
  }
  const _bind = paths.len;
  const _bind$2 = 6 > _bind ? _bind : 6;
  return _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGsE(paths.buf, 0, _bind$2));
}
function _M0FP28DaliBerr9guidtrail11make__graph() {
  const _bind = [];
  const _tmp = _M0MPB3Map3MapGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  return new _M0TP28DaliBerr9guidtrail5Graph(_tmp, _M0MPB3Map3MapGsRP28DaliBerr9guidtrail7OutsideE(new _M0TPB9ArrayViewGUsRP28DaliBerr9guidtrail7OutsideEE(_bind$2, 0, 0), undefined), 0, 0, 0, 0);
}
function _M0FP28DaliBerr9guidtrail7objects(old, fresh, graph, f, x, target, issues) {
  const _bind = _M0MPB3Map3getGsRPB3MapGsbEE(fresh.objects, target);
  if (_bind === undefined) {
    return;
  } else {
    const _Some = _bind;
    const _now = _Some;
    if (_M0MPB3Map8containsGsbE(_now, x.file_id)) {
      graph.checked_ids = graph.checked_ids + 1 | 0;
      return undefined;
    }
    const _bind$2 = _M0MPB3Map3getGssE(fresh.by_path, target);
    if (_bind$2 === undefined) {
      return;
    } else {
      const _Some$2 = _bind$2;
      const _id = _Some$2;
      const _bind$3 = _M0MP28DaliBerr9guidtrail7Catalog4solo(fresh, _id);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _bind$4 = _M0MP28DaliBerr9guidtrail7Catalog4solo(old, _id);
        if (_bind$4 === undefined) {
          return;
        } else {
          const _Some$3 = _bind$4;
          const _prev = _Some$3;
          const _bind$5 = _M0MPB3Map3getGsRPB3MapGsbEE(old.objects, _prev);
          if (_bind$5 === undefined) {
            return;
          } else {
            const _Some$4 = _bind$5;
            const _past = _Some$4;
            if (_M0MPB3Map8containsGsbE(_past, x.file_id)) {
              _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(issues, _M0FP28DaliBerr9guidtrail7at__ref("error", x.guid === "" ? "lost-local" : "lost-object", f, x, _prev, new _M0TPB5ArrayGsE([target], 1)));
              return;
            } else {
              return;
            }
          }
        }
      }
    }
  }
}
function _M0FP28DaliBerr9guidtrail7connect(old, fresh, issues) {
  const graph = _M0FP28DaliBerr9guidtrail11make__graph();
  const _bind = fresh.entries;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const src = _M0FP28DaliBerr9guidtrail4stem(f.path);
      const _bind$4 = f.links;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const x = _bind$6[_$2];
          _L: {
            graph.pointers = graph.pointers + 1 | 0;
            if (x.guid === "") {
              if (f.kind === "yaml") {
                _M0FP28DaliBerr9guidtrail7objects(old, fresh, graph, f, x, src, issues);
              }
              break _L;
            }
            const _bind$7 = _M0MPB3Map3getGsRPB5ArrayGsEE(fresh.by_guid, x.guid);
            if (_bind$7 === undefined) {
              const _bind$8 = _M0MP28DaliBerr9guidtrail7Catalog4solo(old, x.guid);
              if (_bind$8 === undefined) {
                graph.out_of_scope = graph.out_of_scope + 1 | 0;
                const row = _M0MPB3Map13get__or__initGsRP28DaliBerr9guidtrail7OutsideE(graph.outside, x.guid, () => new _M0TP28DaliBerr9guidtrail7Outside(x.guid, new _M0TP28DaliBerr9guidtrail4Site(f.path, x.line), 0));
                row.uses = row.uses + 1 | 0;
              } else {
                const _Some = _bind$8;
                const _prev = _Some;
                _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(issues, _M0FP28DaliBerr9guidtrail7at__ref(fresh.meta_gap ? "warning" : "error", fresh.meta_gap ? "uncertain-loss" : "lost-guid", f, x, _prev, new _M0TPB5ArrayGsE([], 0)));
              }
            } else {
              const _Some = _bind$7;
              const _x = _Some;
              if (_x.len === 1) {
                const _target = _x.buf[0];
                graph.in_scope = graph.in_scope + 1 | 0;
                _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(_M0MPB3Map13get__or__initGsRPB5ArrayGRP28DaliBerr9guidtrail4EdgeEE(graph.edges, src, () => new _M0TPB5ArrayGRP28DaliBerr9guidtrail4EdgeE([], 0)), new _M0TP28DaliBerr9guidtrail4Edge(_target, new _M0TP28DaliBerr9guidtrail4Site(f.path, x.line)));
                _M0FP28DaliBerr9guidtrail7objects(old, fresh, graph, f, x, _target, issues);
              } else {
                _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(issues, _M0FP28DaliBerr9guidtrail7at__ref("error", "ambiguous-ref", f, x, "", _M0FP28DaliBerr9guidtrail10first__six(_x)));
              }
            }
            break _L;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return graph;
}
function _M0FP28DaliBerr9guidtrail16inspect__against(before, next, compared) {
  const events = new _M0TPB5ArrayGRP28DaliBerr9guidtrail5EventE([], 0);
  const after = _M0FP28DaliBerr9guidtrail7catalog(next, events);
  if (compared) {
    _M0FP28DaliBerr9guidtrail7changes(before, after, events);
    if (before.incomplete > 0) {
      _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(events, _M0FP28DaliBerr9guidtrail5event("warning", "baseline-gap", "Assets", undefined, undefined, undefined, undefined, undefined, undefined, _M0MPC13int3Int18to__string_2einner(before.incomplete, 10)));
    }
  }
  const graph = _M0FP28DaliBerr9guidtrail7connect(before, after, events);
  return new _M0TP28DaliBerr9guidtrail6Review(after, graph, events);
}
function _M0FP28DaliBerr9guidtrail13compare__rows(old, next, compared) {
  const scratch = new _M0TPB5ArrayGRP28DaliBerr9guidtrail5EventE([], 0);
  const before = _M0FP28DaliBerr9guidtrail7catalog(compared ? old : new _M0TPB5ArrayGRP28DaliBerr9guidtrail4FactE([], 0), scratch);
  const review = _M0FP28DaliBerr9guidtrail16inspect__against(before, next, compared);
  return _M0FP28DaliBerr9guidtrail14finish__review(before, review, compared);
}
function _M0FP28DaliBerr9guidtrail12source__guid(scope, path) {
  const asset = _M0FP28DaliBerr9guidtrail4stem(path);
  const _bind = _M0MPB3Map3getGssE(scope.by_path, asset);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _id = _Some;
    return _M0IPC16option6OptionPB2Eq5equalGsE(_M0MP28DaliBerr9guidtrail7Catalog4solo(scope, _id), asset) ? _id : undefined;
  }
}
function _M0FP28DaliBerr9guidtrail17supporting__sites(scope, wanted) {
  const _bind = [];
  const hits = _M0MPB3Map3MapGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(new _M0TPB9ArrayViewGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteEE(_bind, 0, 0), undefined);
  if (wanted.size === 0) {
    return hits;
  }
  const _bind$2 = scope.entries;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const f = _bind$4[_];
      _L: {
        const _p = f.links;
        if (_p.len === 0) {
          break _L;
        }
        const _bind$5 = _M0FP28DaliBerr9guidtrail12source__guid(scope, f.path);
        if (_bind$5 === undefined) {
          break _L;
        } else {
          const _Some = _bind$5;
          const _source = _Some;
          const _bind$6 = f.links;
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$7) {
              const link = _bind$8[_$2];
              const key = new _M0TP28DaliBerr9guidtrail7Binding(_source, f.kind === "meta", link.owner, link.guid, link.file_id);
              if (_M0MPB3Map8containsGRP28DaliBerr9guidtrail7BindingbE(wanted, key) && !_M0MPB3Map8containsGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(hits, key)) {
                _M0MPB3Map3setGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(hits, key, new _M0TP28DaliBerr9guidtrail4Site(f.path, link.line));
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return hits;
}
function _M0FP28DaliBerr9guidtrail16target__evidence(scope, binding, code) {
  const id = code === "lost-local" ? binding.source : binding.guid;
  const _bind = _M0MP28DaliBerr9guidtrail7Catalog4solo(scope, id);
  if (_bind === undefined) {
    if (code === "lost-guid" && (!_M0MPB3Map8containsGsRPB5ArrayGsEE(scope.by_guid, id) && !scope.meta_gap)) {
      return _M0DTP28DaliBerr9guidtrail14TargetEvidence6Absent__;
    }
    return _M0DTP28DaliBerr9guidtrail14TargetEvidence7Unknown__;
  } else {
    const _Some = _bind;
    const _path = _Some;
    if (code === "lost-guid") {
      return new _M0DTP28DaliBerr9guidtrail14TargetEvidence7Present(_path);
    }
    const _bind$2 = _M0MPB3Map3getGsRPB3MapGsbEE(scope.objects, _path);
    if (_bind$2 === undefined) {
      return _M0DTP28DaliBerr9guidtrail14TargetEvidence7Unknown__;
    } else {
      const _Some$2 = _bind$2;
      const _ids = _Some$2;
      return _M0MPB3Map8containsGsbE(_ids, binding.file_id) ? new _M0DTP28DaliBerr9guidtrail14TargetEvidence7Present(_path) : _M0DTP28DaliBerr9guidtrail14TargetEvidence6Absent__;
    }
  }
}
function _M0FP28DaliBerr9guidtrail17attribute__losses(base, left, right, result) {
  const _bind = [];
  const wanted = _M0MPB3Map3MapGRP28DaliBerr9guidtrail7BindingbE(new _M0TPB9ArrayViewGURP28DaliBerr9guidtrail7BindingbEE(_bind, 0, 0), undefined);
  const losses = new _M0TPB5ArrayGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE([], 0);
  const _bind$2 = result.events;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const e = _bind$4[_];
      _L: {
        let _tmp$2;
        const _p = e.level;
        const _p$2 = "error";
        if (!(_p === _p$2)) {
          _tmp$2 = true;
        } else {
          _tmp$2 = !(e.code === "lost-guid" || (e.code === "lost-object" || e.code === "lost-local"));
        }
        if (_tmp$2) {
          break _L;
        }
        const _bind$5 = _M0FP28DaliBerr9guidtrail12source__guid(result.scope, e.file);
        if (_bind$5 === undefined) {
          break _L;
        } else {
          const _Some = _bind$5;
          const _source = _Some;
          const key = new _M0TP28DaliBerr9guidtrail7Binding(_source, _M0MPC16string6String11has__suffix(e.file, _M0FP28DaliBerr9guidtrail17attribute__lossesN6recordS5031), e.owner, e.guid, e.file_id);
          _M0MPB3Map3setGRP28DaliBerr9guidtrail7BindingbE(wanted, key, true);
          _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(losses, { _0: key, _1: e });
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const original = _M0FP28DaliBerr9guidtrail17supporting__sites(base, wanted);
  const a = _M0FP28DaliBerr9guidtrail17supporting__sites(left, wanted);
  const b = _M0FP28DaliBerr9guidtrail17supporting__sites(right, wanted);
  const crossings = new _M0TPB5ArrayGRP28DaliBerr9guidtrail8CrossingE([], 0);
  let total = 0;
  const _bind$5 = losses.len;
  const _bind$6 = losses.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const pair = _bind$6[_];
      _L: {
        const _key = pair._0;
        const _issue = pair._1;
        if (_M0MPB3Map8containsGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(original, _key)) {
          break _L;
        }
        let reference_side;
        let changed_side;
        let reference;
        let added;
        let changed;
        _L$2: {
          _L$3: {
            const _bind$7 = _M0MPB3Map3getGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(a, _key);
            const _bind$8 = _M0MPB3Map3getGRP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail4SiteE(b, _key);
            if (_bind$7 === undefined) {
              if (_bind$8 === undefined) {
                break _L$3;
              } else {
                const _Some = _bind$8;
                const _site = _Some;
                reference_side = "right";
                changed_side = "left";
                reference = _site;
                added = right;
                changed = left;
                break _L$2;
              }
            } else {
              const _Some = _bind$7;
              const _site = _Some;
              if (_bind$8 === undefined) {
                reference_side = "left";
                changed_side = "right";
                reference = _site;
                added = left;
                changed = right;
                break _L$2;
              } else {
                break _L$3;
              }
            }
          }
          break _L;
        }
        const _bind$7 = _M0FP28DaliBerr9guidtrail16target__evidence(added, _key, _issue.code);
        if (_bind$7.$tag === 0) {
          const _Present = _bind$7;
          const _target = _Present._0;
          const _bind$8 = _M0FP28DaliBerr9guidtrail16target__evidence(changed, _key, _issue.code);
          if (_bind$8.$tag === 1) {
            total = total + 1 | 0;
            if (crossings.len < 100) {
              _M0MPC15array5Array4pushGURP28DaliBerr9guidtrail7BindingRP28DaliBerr9guidtrail5EventEE(crossings, new _M0TP28DaliBerr9guidtrail8Crossing(reference_side, changed_side, _key.source, reference, _target, _issue));
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: total, _1: crossings };
}
function _M0FP28DaliBerr9guidtrail15branch__summary(review) {
  let errors = 0;
  let warnings = 0;
  const _bind = review.events;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const e = _bind$3[_];
      if (e.level === "error") {
        errors = errors + 1 | 0;
      } else {
        if (e.level === "warning") {
          warnings = warnings + 1 | 0;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28DaliBerr9guidtrail13BranchSummary(errors, warnings, review.scope.incomplete, review.graph.out_of_scope);
}
function _M0FP28DaliBerr9guidtrail18evidence__complete(scope, issues) {
  if (!scope.meta_gap) {
    let _tmp;
    if (scope.incomplete === 0) {
      let _tmp$2;
      let _p;
      _L: {
        _L$2: {
          const _p$2 = issues.len;
          const _p$3 = issues.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$4 = _tmp$3;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              const _p$6 = _p$5.code;
              let _tmp$4;
              switch (_p$6) {
                case "missing-meta": {
                  _tmp$4 = true;
                  break;
                }
                case "orphan-meta": {
                  _tmp$4 = true;
                  break;
                }
                case "folder-mismatch": {
                  _tmp$4 = true;
                  break;
                }
                case "path-collision": {
                  _tmp$4 = true;
                  break;
                }
                case "duplicate-guid": {
                  _tmp$4 = true;
                  break;
                }
                case "invalid-input": {
                  _tmp$4 = true;
                  break;
                }
                default: {
                  _tmp$4 = false;
                }
              }
              if (_tmp$4) {
                _p = true;
                break _L$2;
              }
              _tmp$3 = _p$4 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = false;
          break _L;
        }
        _tmp$2 = _p;
      }
      _tmp = !_tmp$2;
    } else {
      _tmp = false;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0FP28DaliBerr9guidtrail11merge__rows(ancestor, left, right, merged) {
  const base_notes = new _M0TPB5ArrayGRP28DaliBerr9guidtrail5EventE([], 0);
  const base = _M0FP28DaliBerr9guidtrail7catalog(ancestor, base_notes);
  const a = _M0FP28DaliBerr9guidtrail16inspect__against(base, left, true);
  const b = _M0FP28DaliBerr9guidtrail16inspect__against(base, right, true);
  const combined = _M0FP28DaliBerr9guidtrail16inspect__against(base, merged, true);
  const report = _M0FP28DaliBerr9guidtrail14finish__review(base, combined, true);
  const complete = _M0FP28DaliBerr9guidtrail18evidence__complete(base, base_notes) && (_M0FP28DaliBerr9guidtrail18evidence__complete(a.scope, a.events) && (_M0FP28DaliBerr9guidtrail18evidence__complete(b.scope, b.events) && _M0FP28DaliBerr9guidtrail18evidence__complete(combined.scope, combined.events)));
  const _bind = complete ? _M0FP28DaliBerr9guidtrail17attribute__losses(base, a.scope, b.scope, combined) : { _0: 0, _1: new _M0TPB5ArrayGRP28DaliBerr9guidtrail8CrossingE([], 0) };
  const _cross_count = _bind._0;
  const _crossings = _bind._1;
  return new _M0TP28DaliBerr9guidtrail11MergeReport("guidtrail/merge-v1", _M0FP28DaliBerr9guidtrail15branch__summary(a), _M0FP28DaliBerr9guidtrail15branch__summary(b), report, complete, _cross_count, _crossings, _cross_count - _crossings.len | 0);
}
function _M0FP28DaliBerr9guidtrail4scan(path, text, status) {
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP28DaliBerr9guidtrail4FactE(_M0FP28DaliBerr9guidtrail11parse__file(path, text, status)), false, 0, undefined);
}
function _M0FP28DaliBerr9guidtrail12decode__rows(input) {
  const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(input, 0, input.length), 128, true, false);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FPC14json10from__jsonGRPB5ArrayGRP28DaliBerr9guidtrail4FactEE(_tmp, undefined);
  let rows;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    rows = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = rows.len;
  const _bind$4 = rows.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const f = _bind$4[_];
      let _tmp$3;
      const _p = f.kind;
      const _p$2 = _M0FP28DaliBerr9guidtrail10file__kind(f.path);
      if (!(_p === _p$2)) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        const _p$3 = f.guid;
        const _p$4 = "";
        if (!(_p$3 === _p$4)) {
          let _tmp$5;
          const _p$5 = f.kind;
          const _p$6 = "meta";
          if (!(_p$5 === _p$6)) {
            _tmp$5 = true;
          } else {
            const _bind$5 = f.guid;
            _tmp$5 = _M0IP016_24default__implPB2Eq10not__equalGOsE(_M0FP28DaliBerr9guidtrail15normalize__guid(new _M0TPC16string10StringView(_bind$5, 0, _bind$5.length)), f.guid);
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      }
      if (_tmp$3) {
        const _bind$5 = _M0FPB4failGuE(_M0FP28DaliBerr9guidtrail12decode__rowsN6recordS5110, "audit.mbt:172:7-172:36@DaliBerr/guidtrail");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      }
      const _bind$5 = f.links;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$6) {
          const x = _bind$7[_$2];
          let _tmp$5;
          const _bind$8 = x.file_id;
          if (_M0IP016_24default__implPB2Eq10not__equalGOsE(_M0FP28DaliBerr9guidtrail7decimal(new _M0TPC16string10StringView(_bind$8, 0, _bind$8.length)), x.file_id)) {
            _tmp$5 = true;
          } else {
            let _tmp$6;
            if (x.line < 1) {
              _tmp$6 = true;
            } else {
              let _tmp$7;
              const _p$3 = x.guid;
              const _p$4 = "";
              if (!(_p$3 === _p$4)) {
                const _bind$9 = x.guid;
                _tmp$7 = _M0IP016_24default__implPB2Eq10not__equalGOsE(_M0FP28DaliBerr9guidtrail15normalize__guid(new _M0TPC16string10StringView(_bind$9, 0, _bind$9.length)), x.guid);
              } else {
                _tmp$7 = false;
              }
              _tmp$6 = _tmp$7;
            }
            _tmp$5 = _tmp$6;
          }
          if (_tmp$5) {
            const _bind$9 = _M0FPB4failGuE(_M0FP28DaliBerr9guidtrail12decode__rowsN6recordS5111, "audit.mbt:178:9-178:35@DaliBerr/guidtrail");
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
          }
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP28DaliBerr9guidtrail4FactERPC15error5ErrorE2Ok(rows);
}
function _M0FP28DaliBerr9guidtrail12audit__merge(ancestor, left, right, merged) {
  let output;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP28DaliBerr9guidtrail12decode__rows(ancestor);
      let base;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        base = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FP28DaliBerr9guidtrail12decode__rows(left);
      let a;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        a = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$3 = _M0FP28DaliBerr9guidtrail12decode__rows(right);
      let b;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        b = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$4 = _M0FP28DaliBerr9guidtrail12decode__rows(merged);
      let result;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        result = _ok._0;
      } else {
        const _err = _bind$4;
        _try_err = _err._0;
        break _L$2;
      }
      if (base.len === 0 || (a.len === 0 || (b.len === 0 || result.len === 0))) {
        return "{\"failure\":\"empty-input\"}";
      }
      output = _M0FP28DaliBerr9guidtrail11merge__rows(base, a, b, result);
      break _L;
    }
    return "{\"failure\":\"invalid-facts\"}";
  }
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP28DaliBerr9guidtrail11MergeReportE(output), false, 0, undefined);
}
function _M0FP28DaliBerr9guidtrail5audit(baseline, candidate) {
  let output;
  let _try_err;
  _L: {
    _L$2: {
      const _p = "";
      const compared = !(baseline === _p);
      let before;
      if (compared) {
        const _bind = _M0FP28DaliBerr9guidtrail12decode__rows(baseline);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          before = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
      } else {
        before = new _M0TPB5ArrayGRP28DaliBerr9guidtrail4FactE([], 0);
      }
      const _bind = _M0FP28DaliBerr9guidtrail12decode__rows(candidate);
      let after;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        after = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      if (after.len === 0 || compared && before.len === 0) {
        return "{\"failure\":\"empty-input\"}";
      }
      output = _M0FP28DaliBerr9guidtrail13compare__rows(before, after, compared);
      break _L;
    }
    return "{\"failure\":\"invalid-facts\"}";
  }
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP28DaliBerr9guidtrail6ReportE(output), false, 0, undefined);
}

return {file_kind:_M0FP28DaliBerr9guidtrail10file__kind,scan:_M0FP28DaliBerr9guidtrail4scan,audit_merge:_M0FP28DaliBerr9guidtrail12audit__merge,audit:_M0FP28DaliBerr9guidtrail5audit};
})();
// File access belongs to the host. Classification and analysis use MoonBit.

const capacity={files:100000,body:8*1024*1024,total:256*1024*1024,facts:48*1024*1024};
const decoder=new TextDecoder('utf-8',{fatal:true});
const encoder=new TextEncoder();
function collector(limit=capacity.body){
  let bytes=0,volume=2,used=0;
  const rows=[];
  const keep=fact=>{
    volume+=encoder.encode(fact).length+1;
    if(volume>capacity.facts)throw Error('fact-limit');
    rows.push(fact);
  };
  function add(name,data,state=''){
    if(state){keep(scan(name,'',state));return;}
    bytes+=data.byteLength;
    if(bytes>capacity.total)throw Error('text-limit');
    if(data.includes(0)){keep(scan(name,'','binary'));return;}
    let text;
    try{text=decoder.decode(data);}catch{keep(scan(name,'','encoding'));return;}
    keep(scan(name,text,''));
  }
  return {
    need(name,size){
      if(++used>capacity.files)throw Error('file-limit');
      const kind=file_kind(name);
      if(kind==='invalid')throw Error('invalid-path');
      if(!['meta','yaml'].includes(kind)){keep(scan(name,'',''));return false;}
      if(size>limit){keep(scan(name,'','large'));return false;}
      return true;
    },
    add,
    finish(){return '['+rows.join(',')+']';},
    size(){return {files:used,bytes,volume};},
  };
}
function compare(before,after){
  const report=JSON.parse(audit(before,after));
  if(report.failure)throw Error(report.failure);
  if(!report.summary.assets&&!report.summary.metadata&&!report.findings.length)throw Error('empty-input');
  return report;
}
function sampleRows(variant){
  const rows=[];
  const gid=n=>n.repeat(32);
  function put(name,id,text=''){
    rows.push(['Assets/'+name,text],['Assets/'+name+'.meta','fileFormatVersion: 2\nguid: '+gid(id)+'\n']);
  }
  function yaml(type,id,body){return '%YAML 1.1\n--- !u!'+type+' &'+id+'\nUnit:\n  '+body+'\n';}
  function ref(id,n){return '{fileID: '+n+', guid: '+gid(id)+', type: 2}';}
  put(variant==='move'?'Art/Bay.png':'Art/Sea.png',variant==='loss'?'f':'a');
  put('Art/Wake.mat','b',yaml(21,2100000,
    'm_Name: Wake\n  m_Texture: '+ref('a',2800000)));
  put('Parts/Beacon.prefab','c',yaml(1,'9007199254740993',
    'm_Name: Beacon\n  m_Glass: '+ref('b',2100000)));
  put('Port.unity','d',yaml(1,1,'m_Name: Port\n  m_Prop: '+ref('c','9007199254740993')+
    '\n  m_Palette: '+ref('e',11400000)));
  if(variant==='duplicate')put('Art/SeaCopy.png','a');
  if(variant==='object')rows.find(v=>v[0]==='Assets/Parts/Beacon.prefab')[1]=
    yaml(1,'9007199254740992','m_Name: Beacon\n  m_Glass: '+ref('b',2100000));
  return rows;
}
function compareMerge(base,left,right,tree){
  const result=JSON.parse(audit_merge(base,left,right,tree));
  if(result.failure)throw Error(result.failure);
  if(!result.merged.summary.assets&&!result.merged.summary.metadata&&!result.merged.findings.length)
    throw Error('empty-input');
  return result;
}
function mergeExample(keepIdentity=false){
  const make=(variant,textureOnly)=>{
    const rows=sampleRows(variant);
    return '['+(textureOnly?rows.slice(0,2):rows).map(([name,body])=>scan(name,body,'')).join(',')+']';
  };
  const edit=keepIdentity?'move':'loss';
  return compareMerge(make('baseline',true),make('baseline',false),make(edit,true),make(edit,false));
}
function plainMerge(r){
  const lines=['GuidTrail  |  Merge preview'+(r.git?'':' (example)')];
  if(r.git)lines.push('  base '+r.git.base+'\n  left '+r.git.left+'\n  right '+r.git.right+'\n  tree '+r.git.tree);
  for(const name of ['left','right']){
    const v=r[name];
    lines.push('  '+name+' vs base: '+v.errors+' error(s), '+v.warnings+' warning(s), '+v.outside+' outside');
  }
  lines.push(r.attribution_complete?r.cross_count+' proven cross-branch loss(es)':
    'Incomplete evidence. Cross-branch attribution skipped. Review all four snapshots.');
  for(const p of r.crossings){
    const e=p.issue;
    lines.push('  '+p.reference_side+' added '+p.reference.file+':'+p.reference.line+' -> '+p.target,
      '  '+p.changed_side+' removed '+(e.code==='lost-guid'?'GUID '+e.guid:'fileID '+e.file_id)+
      ' | merged '+e.file+':'+e.line+' ('+e.code+')');
  }
  if(r.omitted)lines.push('Additional crossings omitted: '+r.omitted);
  return lines.join('\n')+'\n\nFull merged snapshot vs base\n'+plain(r.merged);
}
function example(kind){
  if(!['move','loss','duplicate','object'].includes(kind))throw Error('unknown-example');
  const facts=list=>'['+list.map(([name,body])=>scan(name,body,'')).join(',')+']';
  return compare(facts(sampleRows('baseline')),facts(sampleRows(kind)));
}
function outcome(r,strict=false){
  if(r.summary.errors)return 1;
  return strict&&(r.summary.warnings||r.summary.outside)?1:0;
}
const English={
  'lost-guid':'A previously unique asset is absent from the candidate scope',
  'lost-object':'A known object ID is missing from this text asset',
  'lost-local':'A local object disappeared from this file',
  'missing-meta':'No companion metadata was supplied for this file',
  'duplicate-guid':'Several asset paths claim this GUID',
  'ambiguous-ref':'A pointer has multiple possible targets',
  'replaced-guid':'The same path now has a different GUID',
  'uncertain-loss':'An old target is missing but incomplete metadata could hide it',
  'case-move':'Only the letter case of this path changed',
  'path-collision':'Paths differ only by letter case',
  'moved':'Same GUID at a new path',
  'coverage':'Part of this file could not be inspected',
  'bad-meta':'A single valid root GUID was expected',
  'folder-mismatch':'The sidecar describes a folder but a file occupies that path',
  'orphan-meta':'The companion file was not found in this scope',
  'conflict':'Unresolved merge markers',
  'invalid-input':'Repeated or invalid snapshot path',
  'baseline-gap':'Some baseline files were not fully readable',
};
function plain(r){
  const x=r.summary;
  const lines=[
    'GuidTrail  |  '+(r.compared?'comparison':'one snapshot')+'  |  '+x.assets+' files, '+x.links+' pointers',
    x.errors+' error(s), '+x.warnings+' warning(s), '+x.notes+' note(s), '+x.outside+' outside both scopes',
  ];
  if(x.group_count)lines.push('','Inspect first (showing '+r.checks.length+' of '+x.group_count+' error groups)');
  for(const g of r.checks){
    lines.push('  '+g.code+'  '+g.target+(g.file_id?' #'+g.file_id:'')+'  |  '+g.reports+' error(s), '+
      g.affected_files+' direct source(s), '+g.scene_count+' linked scene(s)');
    if(g.scenes.length)lines.push('    '+g.scenes.join(', ')+(g.scene_count>g.scenes.length?' …':''));
  }
  for(const item of r.findings){
    const place=item.file+(item.line?':'+item.line:'');
    lines.push('',item.level.toUpperCase()+'  '+item.code+'  '+place,
      '  '+(English[item.code]||item.code)+(item.detail?' ('+item.detail+')':''));
    if(item.guid||item.file_id)lines.push('  '+[item.guid,item.file_id?'fileID '+item.file_id:''].filter(Boolean).join(' / '));
    if(item.previous)lines.push('  Before  '+item.previous);
    for(const path of item.related)lines.push('  Related '+path);
    for(const site of item.via)lines.push('  Used by '+site.file+':'+site.line);
  }
  if(x.omitted)lines.push('Additional findings omitted: '+x.omitted);
  if(r.unknown.length)lines.push('','Unresolved scope (packages and built-ins can appear here)');
  for(const group of r.unknown)lines.push('  '+group.guid+'  x'+group.uses+'  '+group.site.file+':'+group.site.line);
  return lines.join('\n')+'\n';
}

import { lstatSync, readFileSync, readdirSync, mkdtempSync, writeFileSync, rmSync, realpathSync } from 'node:fs';
import { basename, dirname, join, resolve, isAbsolute } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
const usage = `GuidTrail   Read-only checks of Unity text assets and their metadata

  node guidtrail.mjs PROJECT
  node guidtrail.mjs BEFORE AFTER
  node guidtrail.mjs --base HEAD PROJECT
  node guidtrail.mjs --staged PROJECT
  node guidtrail.mjs --merge LEFT RIGHT PROJECT
  node guidtrail.mjs --example loss

Use a project directory or its Assets directory. Two paths compare independent
snapshots. --base compares a local commit with files on disk. --staged compares
HEAD with the Git index. On a new branch without HEAD or when adding this
project's first assets it checks the index alone. Use a complete local checkout.
--merge previews two local commits in a disposable, isolated Git repository.
It ignores working files and the index. Use Git 2.38+ with complete history.
--example accepts loss, move, duplicate, object or merge. It never writes files.
--json emits guidtrail/v1 or guidtrail/merge-v1 for merge previews.
--strict fails on warnings, unknown GUIDs and incomplete attribution too.
--max-mib N sets a per-file text limit of 1–64 MiB (default 8).
Exit 0 = no blocking findings, 1 = findings, 2 = incomplete command or input.
`;
function parse(argv){
  const flags={dirs:[],limit:capacity.body};
  const items=argv.slice();
  while(items.length){
    const value=items.shift();
    if(value==='--json')flags.json=true;
    else if(value==='--strict')flags.strict=true;
    else if(value==='--help'||value==='-h')flags.help=true;
    else if(value==='--staged')flags.staged=true;
    else if(value==='--example')flags.demo=items.shift()||'?';
    else if(value==='--max-mib'){
      const limit=Number(items.shift());
      if(!Number.isInteger(limit)||limit<1||limit>64)throw Error('max-mib');
      flags.limit=limit*1024*1024;
    }else if(value==='--merge'){
      if(flags.merge)throw Error('usage');
      flags.merge=[items.shift(),items.shift()];
      if(flags.merge.some(v=>!v||!/^[\p{L}\p{N}_][\p{L}\p{M}\p{N}._/~^-]{0,255}$/u.test(v)))
        throw Error('invalid-ref');
    }else if(value==='--base'){
      flags.base=items.shift();
      if(!flags.base||!/^[a-zA-Z0-9_][a-zA-Z0-9._/~^-]{0,255}$/.test(flags.base))throw Error('invalid-ref');
    }else if(value==='--'){flags.dirs.push(...items);break;}
    else if(value.startsWith('-'))throw Error('unknown-option');
    else flags.dirs.push(value);
  }
  if(flags.help)return flags;
  const modes=[flags.staged,flags.base,flags.demo,flags.merge].filter(Boolean).length;
  if(modes>1||(flags.demo?flags.dirs.length!==0:flags.dirs.length<1||flags.dirs.length>(modes?1:2)))throw Error('usage');
  return flags;
}
function rootOf(input){
  const dir=resolve(input);
  return basename(dir)==='Assets'?dirname(dir):dir;
}
function readFolder(input,limit){
  const root=rootOf(input), c=collector(limit);
  const stack=['Assets'];
  while(stack.length){
    const name=stack.pop(),physical=join(root,name);
    const stat=lstatSync(physical);
    if(stat.isSymbolicLink())throw Error('link-in-tree');
    if(!stat.isDirectory())throw Error('not-a-folder');
    for(const entry of readdirSync(physical,{withFileTypes:true})){
      const path=name+'/'+entry.name;
      if(entry.isSymbolicLink())throw Error('link-in-tree');
      if(entry.isDirectory()){stack.push(path);continue;}
      if(!entry.isFile())throw Error('special-file');
      const full=join(physical,entry.name);
      const current=lstatSync(full);
      if(!current.isFile())throw Error('changed-during-scan');
      if(!c.need(path,current.size))continue;
      const body=readFileSync(full);
      if(body.length!==current.size)throw Error('changed-during-scan');
      c.add(path,body);
    }
  }
  return c.finish();
}
function git(root,args,input,missingOK=false){
  const cwd=typeof root==='string'?root:root.cwd;
  const env={...process.env};
  if(typeof root!=='string'){
    // Keep an enclosing hook, alternates or custom drivers from overriding
    // the selected repository or leaking into the temporary bare repository.
    for(const key of Object.keys(env))if(/^GIT_/i.test(key))delete env[key];
    Object.assign(env,{GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'',GIT_ATTR_NOSYSTEM:'1'});
  }
  const child=spawnSync('git',['--no-replace-objects','--no-optional-locks','-c','core.fsmonitor=false','-C',cwd,...args],{
    input,windowsHide:true,maxBuffer:96*1024*1024,timeout:60000,
    env:{...env,GIT_NO_LAZY_FETCH:'1',GIT_TERMINAL_PROMPT:'0'},
  });
  if(args[0]==='merge-tree'&&!child.error&&child.status===1)throw Error('merge-conflict');
  if(missingOK&&!child.error&&child.status===1&&!child.stderr.length)return null;
  if(child.error||child.status!==0)throw Error('git-read');
  return child.stdout;
}
function text(bytes){
  try{return new TextDecoder('utf-8',{fatal:true}).decode(bytes);}
  catch{throw Error('git-path-encoding');}
}
// Only a symbolic HEAD pointing to an absent branch is an unborn branch.
// Never discard an unreadable commit, a detached HEAD or a failed Git process.
function indexBaseline(root){
  const oid=git(root,['rev-parse','--quiet','--verify','--end-of-options','HEAD^{commit}'],undefined,true);
  if(oid!==null){
    const hash=text(oid).trim();
    if(!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(hash))throw Error('git-read');
    return hash;
  }
  const ref=text(git(root,['symbolic-ref','--quiet','HEAD'])).trim();
  if(!ref.startsWith('refs/heads/')||git(root,['show-ref','--verify','--quiet','--',ref],undefined,true)!==null)
    throw Error('git-read');
  return null;
}
function checkedHash(raw){
  const hash=text(raw).trim();
  if(!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(hash))throw Error('git-object');
  return hash;
}
function records(root,commit){
  let raw;
  const prefix=typeof root==='string'?'':root.prefix;
  if(typeof root!=='string'){
    // The bare preview uses pinned commit IDs or the synthetic tree ID.
    raw=git(root,['--literal-pathspecs','ls-tree','-rz',commit,'--',prefix+'Assets/']);
  }else if(commit){
    const hash=checkedHash(git(root,['rev-parse','--verify','--end-of-options',commit+'^{commit}']));
    raw=git(root,['ls-tree','-rz',hash,'--','Assets/']);
  }else raw=git(root,['ls-files','--stage','-z','--','Assets/']);
  return text(raw).split('\0').filter(Boolean).map(line=>{
    const i=line.indexOf('\t');
    if(i<0)throw Error('git-index');
    const [mode,v,w]=line.slice(0,i).split(' ');
    const id=commit?w:v;
    if(!/^100(644|755)$/.test(mode))throw Error('link-in-tree');
    if(!commit&&w!=='0')throw Error('unmerged-index');
    if(!/^[a-f0-9]{40,64}$/.test(id))throw Error('git-index');
    const path=line.slice(i+1);
    if(!path.startsWith(prefix+'Assets/'))throw Error('git-location');
    return {path:path.slice(prefix.length),id};
  });
}
function readGit(input,ref,limit,initial=false){
  const root=typeof input==='string'?rootOf(input):input, c=collector(limit);
  if(initial){
    ref=indexBaseline(root);
    if(ref===null)return '';
  }
  const list=records(root,ref);
  if(initial&&!list.length)return '';
  if(!list.length||list.length>capacity.files)throw Error(list.length?'file-limit':'empty-input');
  const sizes=text(git(root,['cat-file','--batch-check'],list.map(v=>v.id+'\n').join(''))).trim().split('\n');
  if(sizes.length!==list.length)throw Error('git-size');
  const todo=[];
  for(let i=0;i<list.length;i++){
    const [id,type,size]=sizes[i].trim().split(' '),file=list[i],n=Number(size);
    if(id!==file.id||type!=='blob'||!Number.isSafeInteger(n)||n<0)throw Error('git-size');
    if(c.need(file.path,n))todo.push({...file,n});
  }
  let at=0;
  while(at<todo.length){
    let size=0;const batch=[];
    while(at<todo.length&&batch.length<1024&&(size+todo[at].n<=16*1024*1024||!batch.length)){
      const file=todo[at++];batch.push(file);size+=file.n;
    }
    const bytes=git(root,['cat-file','--batch'],batch.map(v=>v.id+'\n').join(''));
    let begin=0;
    for(const row of batch){
      const end=bytes.indexOf(10,begin);
      if(end<0||text(bytes.subarray(begin,end))!==row.id+' blob '+row.n)throw Error('git-object');
      begin=end+1;
      if(bytes[begin+row.n]!==10)throw Error('git-object');
      c.add(row.path,bytes.subarray(begin,begin+row.n));
      begin+=row.n+1;
    }
    if(begin!==bytes.length)throw Error('git-object');
  }
  return c.finish();
}
function previewMerge(input,refs,limit){
  const source={cwd:rootOf(input)};
  const attr=name=>text(git(source,['rev-parse','--path-format=absolute',...name])).replace(/\r?\n$/,'');
  if(attr(['--is-shallow-repository'])!=='false')throw Error('shallow-history');
  const objects=attr(['--git-path','objects']), prefix=attr(['--show-prefix']);
  if(!isAbsolute(objects)||/[\r\n]/.test(objects+prefix))throw Error('git-location');
  const [left,right]=refs.map(ref=>{
    const raw=git(source,['rev-parse','--quiet','--verify','--end-of-options',ref+'^{commit}'],undefined,true);
    if(!raw)throw Error('invalid-ref');
    return checkedHash(raw);
  });
  const parent=realpathSync(tmpdir());
  const cwd=mkdtempSync(join(parent,'guidtrail-merge-'));
  if(dirname(cwd)!==parent||!basename(cwd).startsWith('guidtrail-merge-'))throw Error('temp-location');
  const temp={cwd,prefix};
  try{
    const algorithm=left.length===64?'sha256':'sha1';
    git(temp,['init','--bare','--template=','--quiet','--object-format='+algorithm]);
    // Only the disposable repository is writable. Even synthetic merge
    // blobs are absent from the source repository's object database.
    writeFileSync(join(cwd,'objects','info','alternates'),objects+'\n',{flag:'wx'});
    const bases=git(temp,['merge-base','--all',left,right],undefined,true);
    if(!bases)throw Error('unrelated-history');
    if(text(bases).trim().split('\n').length!==1)throw Error('multiple-merge-bases');
    const base=checkedHash(bases);
    const tree=checkedHash(git(temp,['merge-tree','--write-tree','--no-messages',left,right]));
    const rows=[base,left,right,tree].map(id=>readGit(temp,id,limit));
    const result=compareMerge(...rows);
    return {...result,git:{base,left,right,tree}};
  }finally{
    rmSync(cwd,{recursive:true,force:true,maxRetries:3});
  }
}
function execute(flags){
  if(flags.demo==='merge')return mergeExample();
  if(flags.demo)return example(flags.demo);
  const [first,second]=flags.dirs;
  if(flags.merge)return previewMerge(first,flags.merge,flags.limit);
  const before=flags.staged?readGit(first,null,flags.limit,true):
    flags.base?readGit(first,flags.base,flags.limit):
    second?readFolder(first,flags.limit):'';
  const after=flags.staged?readGit(first,null,flags.limit):readFolder(second||first,flags.limit);
  return compare(before,after);
}
const args=process.argv.slice(2);
try{
  const opts=parse(args);
  if(opts.help)process.stdout.write(usage);
  else{
    const report=execute(opts);
    const merge=report.schema==='guidtrail/merge-v1';
    process.stdout.write(opts.json?JSON.stringify(report,null,2)+'\n':merge?plainMerge(report):plain(report));
    process.exitCode=merge&&opts.strict&&!report.attribution_complete?1:outcome(merge?report.merged:report,opts.strict);
  }
}catch(e){
  const tag=e.code==='ENOENT'?'missing-input':e.code==='EACCES'?'permission':
    /^[a-z][a-z0-9-]{1,39}$/.test(e.message)?e.message:'scan-failed';
  // Paths in raw OS errors can include the user's local account or workspace.
  process.stderr.write(args.includes('--json')?JSON.stringify({failure:tag})+'\n':'GuidTrail: '+tag+'. Run with --help.\n');
  process.exitCode=2;
}
