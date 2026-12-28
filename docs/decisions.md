# What counts as evidence?

A reference from an asset to another object can carry both a GUID and a file ID. A path-only comparison loses moves. A GUID-only comparison can miss a deleted sub-object. Converting a file ID through a JavaScript number can also erase a meaningful difference.

- A previously unique GUID disappearing from the scan while a surviving serialized pointer still uses it is actionable. A GUID seen only in a reference may belong to a package outside the selected tree. Keep that evidence separate.
- A file ID needs a positive baseline match and comparable object headers. Imported resources and stripped data can be opaque. Never synthesize an ID from a file name.
- Show a short path back to a consumer. It establishes a dependency to inspect. It cannot establish a visible runtime defect.
- Input is local. The scanner must work without Unity, Unity project code, a server, third-party APIs or write access to the project. Outputs must not contain whole scene contents.

The examples use a simplified subset of Unity text files. See [asset metadata](https://docs.unity3d.com/6000.0/Documentation/Manual/AssetMetadata.html), [GUID and local file ID](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/AssetDatabase.TryGetGUIDAndLocalFileIdentifier.html), [text serialization](https://docs.unity3d.com/6000.0/Documentation/Manual/FormatDescription.html) and [folder rules](https://docs.unity3d.com/6000.0/Documentation/Manual/SpecialFolders.html).
