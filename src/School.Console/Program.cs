using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using School.Application.Interfaces;
using School.Application.Services;
using School.Infrastructure;

class Program
{
    static void Main(string[] args)
    {
        var configuration = new ConfigurationBuilder()
            .SetBasePath(AppContext.BaseDirectory)
            .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
            .Build();

        var services = new ServiceCollection();

        services.Configure<StorageSettings>(configuration.GetSection("StorageSettings"));

        var dataDir = configuration["StorageSettings:DataDirectory"] ?? "data";
        var provider = configuration["StorageSettings:Provider"] ?? "Json";
        var useCsv = provider.Equals("Csv", StringComparison.OrdinalIgnoreCase);

        if (useCsv)
        {
            var csvPath = Path.Combine(dataDir, "students.csv");
            services.AddScoped<IStudentRepository>(_ => new CsvStudentRepository(csvPath));
        }
        else
        {
            services.AddScoped<IStudentRepository, FileStudentRepository>();
        }

        services.AddScoped<ITeacherRepository, FileTeacherRepository>();
        services.AddScoped<ICourseRepository, FileCourseRepository>();
        services.AddScoped<SchoolService>();

        var serviceProvider = services.BuildServiceProvider();
        var schoolService = serviceProvider.GetRequiredService<SchoolService>();

        var studentResult = schoolService.RegisterNewStudent("Alice Smith", "alice@school.com");
        if (!studentResult.IsSuccess)
        {
            Console.WriteLine($"Error registering student: {studentResult.Error}");
        }

        var hireResult = schoolService.HireTeacher("Dr. Alan Turing", "Computer Science", true);
        if (!hireResult.IsSuccess)
        {
            Console.WriteLine($"Notice: {hireResult.Error}");
        }

        var courseResult = schoolService.CreateCourse("Software Architecture", 25);
        if (!courseResult.IsSuccess)
        {
            Console.WriteLine($"Error creating course: {courseResult.Error}");
        }

        Console.WriteLine("\nRegistered Students:");
        foreach (var student in schoolService.ListStudents())
        {
            Console.WriteLine($"- {student.Name} ({student.Email})");
        }

        Console.WriteLine("\nHired Teachers:");
        foreach (var teacher in schoolService.GetAllTeachers())
        {
            Console.WriteLine($"- {teacher.Name} | Dept: {teacher.Department} | Head: {teacher.IsDepartmentHead}");
        }

        Console.WriteLine("\nAvailable Courses:");
        foreach (var course in schoolService.GetAllCourses())
        {
            Console.WriteLine($"- {course.Title} (Max Capacity: {course.MaxCapacity})");
        }
    }
}