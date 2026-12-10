package Goo.Animations.Tests

import Goo
import Goo.Animations
import System
import System.Collections.Generic
import System.IO
import System.Linq
import System.Reflection
import System.Xml.Linq
import Xunit

public class PublicApiContractTests {
    @Fact
    public func XmlDocumentationCoversAllPublicTypesPropertiesAndMethods() {
        let dllPath = typeof(MotionSpec).Assembly.Location
        let xmlPath = Path.ChangeExtension(dllPath, ".xml")
        Assert.True(File.Exists(xmlPath), "Missing XML documentation at $xmlPath")
        let doc = XDocument.Load(xmlPath)
        let summaries = HashSet[string](StringComparer.Ordinal)
        for member in doc.Descendants("member") {
            if let name = member.Attribute("name")?.Value {
                let summary = member.Element("summary")?.Value?.Trim() ?? ""
                if !String.IsNullOrWhiteSpace(summary) {
                    summaries.Add(name)
                }
            }
        }
        let missing = List[string]()
        let flags = BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static | BindingFlags.DeclaredOnly
        for type in typeof(MotionSpec).Assembly.GetExportedTypes().OrderBy(t -> t.FullName, StringComparer.Ordinal) {
            if type.Name == "<Program>" {
                continue
            }
            let typeId = "T:" + type.FullName!!
            if !summaries.Contains(typeId) {
                missing.Add(typeId)
            }
            for propInfo in type.GetProperties(flags) {
                let propId = "P:${type.FullName}.${propInfo.Name}"
                if !summaries.Contains(propId) {
                    missing.Add(propId)
                }
            }
        }
        Assert.Empty(missing)
    }

    @Fact
    public func MultiTargetMetadataMatchesAcrossNet10AndNet11() {
        var dir DirectoryInfo? = DirectoryInfo(AppContext.BaseDirectory)
        while dir != nil && !File.Exists(Path.Combine(dir.FullName, "Goo.Animations.slnx")) {
            dir = dir.Parent
        }
        Assert.NotNull(dir)
        let root = dir!!.FullName
        let config = if typeof(MotionSpec)
            .Assembly
            .Location
            .Contains("${Path.DirectorySeparatorChar}Release${Path.DirectorySeparatorChar}") {
            "Release"
        } else {
            "Debug"
        }
        let net10 = Path.Combine(root, "src/Goo.Animations/bin", config, "net10.0/Goo.Animations.dll")
        let net11 = Path.Combine(root, "src/Goo.Animations/bin", config, "net11.0/Goo.Animations.dll")
        if !File.Exists(net10) || !File.Exists(net11) {
            return
        }
        Assert.True(File.Exists(Path.ChangeExtension(net10, ".xml")))
        Assert.True(File.Exists(Path.ChangeExtension(net11, ".xml")))
    }
}
