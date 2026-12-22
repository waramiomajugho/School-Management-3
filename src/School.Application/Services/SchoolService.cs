using School.Domain;
using School.Application.Interfaces;

namespace School.Application.Services;

public class SchoolService
{
  private readonly IStudentRepository _studentRepository;
  private readonly ITeacherRepository _teacherRepository;
  private readonly ICourseRepository _courseRepository;

  public SchoolService(
      IStudentRepository studentRepository,
      ITeacherRepository teacherRepository,
      ICourseRepository courseRepository)
  {
    _studentRepository = studentRepository;
    _teacherRepository = teacherRepository;
    _courseRepository = courseRepository;
  }

  public Result<Student> RegisterNewStudent(string name, string email)
  {
    if (string.IsNullOrWhiteSpace(name))
      return Result<Student>.Fail("Student name is required.");

    if (string.IsNullOrWhiteSpace(email))
      return Result<Student>.Fail("Student email is required.");

    var student = new Student
    {
      Name = name,
      Email = email
    };

    _studentRepository.AddStudent(student);
    return Result<Student>.Ok(student);
  }

  public IEnumerable<Student> GetAllStudents()
  {
    return _studentRepository.GetAllStudents();
  }

  public IEnumerable<Student> ListStudents()
  {
    return _studentRepository.GetAllStudents();
  }

  public Result<Student> GetStudentById(Guid id)
  {
    var student = _studentRepository.GetStudentById(id);
    if (student is null)
      return Result<Student>.Fail($"Student '{id}' was not found.");

    return Result<Student>.Ok(student);
  }

  public Result AddStudent(Student student)
  {
    if (student is null)
      return Result.Fail("Student cannot be null.");

    _studentRepository.AddStudent(student);
    return Result.Ok();
  }

  public Result UpdateStudent(Student student)
  {
    if (student is null)
      return Result.Fail("Student cannot be null.");

    _studentRepository.UpdateStudent(student);
    return Result.Ok();
  }

  public Result DeleteStudent(Guid id)
  {
    var existing = _studentRepository.GetStudentById(id);
    if (existing is null)
      return Result.Fail($"Student '{id}' was not found.");

    _studentRepository.DeleteStudent(id);
    return Result.Ok();
  }

  public Result<Teacher> HireTeacher(string name, string department, bool isDepartmentHead)
  {
    if (string.IsNullOrWhiteSpace(name))
      return Result<Teacher>.Fail("Teacher name is required.");

    if (string.IsNullOrWhiteSpace(department))
      return Result<Teacher>.Fail("Department is required.");

    if (isDepartmentHead)
    {
      var existingTeachers = _teacherRepository.GetAll();
      var departmentHasHead = existingTeachers.Any(t =>
          t.Department.Equals(department, StringComparison.OrdinalIgnoreCase) && t.IsDepartmentHead);

      if (departmentHasHead)
        return Result<Teacher>.Fail($"Department '{department}' already has an assigned department head.");
    }

    var teacher = new Teacher
    {
      Name = name,
      Department = department,
      IsDepartmentHead = isDepartmentHead
    };

    _teacherRepository.Add(teacher);
    return Result<Teacher>.Ok(teacher);
  }

  public IEnumerable<Teacher> GetAllTeachers()
  {
    return _teacherRepository.GetAll();
  }

  public Result<Course> CreateCourse(string title, int maxCapacity)
  {
    if (string.IsNullOrWhiteSpace(title))
      return Result<Course>.Fail("Course title is required.");

    if (maxCapacity <= 0)
      return Result<Course>.Fail("Course max capacity must be greater than zero.");

    var course = new Course
    {
      Title = title,
      MaxCapacity = maxCapacity
    };

    _courseRepository.AddCourse(course);
    return Result<Course>.Ok(course);
  }

  public IEnumerable<Course> GetAllCourses()
  {
    return _courseRepository.GetAll();
  }
}